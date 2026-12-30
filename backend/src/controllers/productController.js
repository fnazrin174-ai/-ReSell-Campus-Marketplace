import { env } from '../config/env.js';
import { getAdminClient, getPublicClient } from '../config/supabase.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeProduct } from '../utils/serializers.js';
import {
  CONDITION_VALUES,
  createProductSchema,
  productQuerySchema,
  updateProductSchema,
  updateStatusSchema,
  uuidParamSchema,
} from '../utils/validators.js';

const PRODUCT_SELECT = `
  *,
  seller:profiles!seller_id (
    id,
    name,
    department,
    campus_year,
    rating,
    verified
  )
`;

function sanitizeSearch(input) {
  return String(input || '')
    .replace(/[%_,()]/g, ' ')
    .trim()
    .slice(0, 100);
}

function parseStoragePathFromUrl(url) {
  const marker = `/storage/v1/object/public/${env.storageBucket}/`;
  const idx = String(url || '').indexOf(marker);
  if (idx === -1) return null;
  return decodeURIComponent(url.slice(idx + marker.length));
}

export const listProducts = asyncHandler(async (req, res) => {
  const query = productQuerySchema.parse(req.query);
  const supabase = getPublicClient();

  let builder = supabase
    .from('products')
    .select(PRODUCT_SELECT, { count: 'exact' });

  if (query.category) {
    builder = builder.eq('category', query.category);
  }
  if (query.status) {
    builder = builder.eq('status', query.status);
  } else if (query.hideSold) {
    builder = builder.neq('status', 'sold');
  }
  if (query.featured !== undefined) {
    builder = builder.eq('featured', query.featured);
  }
  if (query.sellerId) {
    builder = builder.eq('seller_id', query.sellerId);
  }
  if (query.minPrice !== undefined) {
    builder = builder.gte('price', query.minPrice);
  }
  if (query.maxPrice !== undefined) {
    builder = builder.lte('price', query.maxPrice);
  }
  if (query.condition) {
    const conds = query.condition
      .split(',')
      .map((c) => c.trim())
      .filter((c) => CONDITION_VALUES.includes(c));
    if (conds.length > 0) {
      builder = builder.in('condition', conds);
    }
  }
  if (query.q) {
    const term = sanitizeSearch(query.q);
    if (term) {
      builder = builder.or(
        `title.ilike.%${term}%,description.ilike.%${term}%,location.ilike.%${term}%`
      );
    }
  }

  switch (query.sort) {
    case 'price-asc':
      builder = builder.order('price', { ascending: true });
      break;
    case 'price-desc':
      builder = builder.order('price', { ascending: false });
      break;
    case 'popular':
      builder = builder.order('views', { ascending: false });
      break;
    case 'newest':
    default:
      builder = builder.order('created_at', { ascending: false });
      break;
  }

  const from = (query.page - 1) * query.limit;
  const to = from + query.limit - 1;
  builder = builder.range(from, to);

  const { data, error, count } = await builder;
  if (error) {
    throw new AppError(error.message, 500, 'PRODUCTS_QUERY_FAILED');
  }

  const total = count ?? 0;
  res.json({
    ok: true,
    items: (data || []).map(serializeProduct),
    pagination: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / query.limit)),
      hasMore: from + (data?.length || 0) < total,
    },
  });
});

export const getCategoryCounts = asyncHandler(async (_req, res) => {
  const supabase = getPublicClient();
  const { data, error } = await supabase
    .from('products')
    .select('category')
    .neq('status', 'sold');

  if (error) {
    throw new AppError(error.message, 500, 'CATEGORY_COUNTS_FAILED');
  }

  const counts = {};
  (data || []).forEach((row) => {
    counts[row.category] = (counts[row.category] || 0) + 1;
  });

  res.json({ ok: true, counts });
});

export const getMyListings = asyncHandler(async (req, res) => {
  const { data, error } = await req.supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('seller_id', req.user.id)
    .order('updated_at', { ascending: false });

  if (error) {
    throw new AppError(error.message, 500, 'MY_LISTINGS_FAILED');
  }

  res.json({
    ok: true,
    items: (data || []).map(serializeProduct),
  });
});

export const getProduct = asyncHandler(async (req, res) => {
  const id = uuidParamSchema.parse(req.params.id);
  const supabase = getPublicClient();

  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('id', id)
    .single();

  if (error || !data) {
    throw new AppError('Listing not found.', 404, 'PRODUCT_NOT_FOUND');
  }

  res.json({ ok: true, item: serializeProduct(data) });
});

export const incrementProductViews = asyncHandler(async (req, res) => {
  const id = uuidParamSchema.parse(req.params.id);
  const supabase = getPublicClient();

  const { data, error } = await supabase.rpc('increment_product_views', {
    target_product_id: id,
  });

  if (error) {
    throw new AppError(error.message, 400, 'VIEW_INCREMENT_FAILED');
  }

  res.json({ ok: true, views: data ?? null });
});

export const createProduct = asyncHandler(async (req, res) => {
  const input = createProductSchema.parse(req.body);

  const { data, error } = await req.supabase
    .from('products')
    .insert({
      seller_id: req.user.id,
      title: input.title,
      description: input.description,
      price: input.price,
      original_price: input.originalPrice,
      category: input.category,
      condition: input.condition,
      status: 'available',
      location: input.location,
      images: input.images,
      negotiable: input.negotiable,
    })
    .select(PRODUCT_SELECT)
    .single();

  if (error) {
    throw new AppError(error.message, 400, 'PRODUCT_CREATE_FAILED');
  }

  res.status(201).json({ ok: true, item: serializeProduct(data) });
});

async function assertOwnership(supabase, productId, userId) {
  const { data: existing, error } = await supabase
    .from('products')
    .select('id, seller_id, images')
    .eq('id', productId)
    .single();

  if (error || !existing) {
    throw new AppError('Listing not found.', 404, 'PRODUCT_NOT_FOUND');
  }
  if (existing.seller_id !== userId) {
    throw new AppError('You can only modify your own listings.', 403, 'FORBIDDEN');
  }
  return existing;
}

export const updateProduct = asyncHandler(async (req, res) => {
  const id = uuidParamSchema.parse(req.params.id);
  const input = updateProductSchema.parse(req.body);

  await assertOwnership(req.supabase, id, req.user.id);

  const patch = {};
  if (input.title !== undefined) patch.title = input.title;
  if (input.description !== undefined) patch.description = input.description;
  if (input.price !== undefined) patch.price = input.price;
  if (input.originalPrice !== undefined) patch.original_price = input.originalPrice;
  if (input.category !== undefined) patch.category = input.category;
  if (input.condition !== undefined) patch.condition = input.condition;
  if (input.status !== undefined) patch.status = input.status;
  if (input.location !== undefined) patch.location = input.location;
  if (input.images !== undefined) patch.images = input.images;
  if (input.negotiable !== undefined) patch.negotiable = input.negotiable;

  const { data, error } = await req.supabase
    .from('products')
    .update(patch)
    .eq('id', id)
    .eq('seller_id', req.user.id)
    .select(PRODUCT_SELECT)
    .single();

  if (error) {
    throw new AppError(error.message, 400, 'PRODUCT_UPDATE_FAILED');
  }

  res.json({ ok: true, item: serializeProduct(data) });
});

export const updateProductStatus = asyncHandler(async (req, res) => {
  const id = uuidParamSchema.parse(req.params.id);
  const { status } = updateStatusSchema.parse(req.body);

  await assertOwnership(req.supabase, id, req.user.id);

  const { data, error } = await req.supabase
    .from('products')
    .update({ status })
    .eq('id', id)
    .eq('seller_id', req.user.id)
    .select(PRODUCT_SELECT)
    .single();

  if (error) {
    throw new AppError(error.message, 400, 'PRODUCT_STATUS_FAILED');
  }

  res.json({ ok: true, item: serializeProduct(data) });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const id = uuidParamSchema.parse(req.params.id);
  const existing = await assertOwnership(req.supabase, id, req.user.id);

  const { error } = await req.supabase
    .from('products')
    .delete()
    .eq('id', id)
    .eq('seller_id', req.user.id);

  if (error) {
    throw new AppError(error.message, 400, 'PRODUCT_DELETE_FAILED');
  }

  // Best-effort cleanup of uploaded Supabase Storage images owned by this user
  const ownedPaths = (existing.images || [])
    .map(parseStoragePathFromUrl)
    .filter((p) => p && p.startsWith(`${req.user.id}/`));

  if (ownedPaths.length > 0) {
    try {
      const storageClient = getAdminClient();
      await storageClient.storage.from(env.storageBucket).remove(ownedPaths);
    } catch {
      // Do not fail delete response if cleanup fails or service key isn't set
    }
  }

  res.json({ ok: true, deletedId: id });
});
