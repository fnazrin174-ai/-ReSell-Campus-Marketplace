import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeProduct } from '../utils/serializers.js';
import { uuidParamSchema } from '../utils/validators.js';

const WISHLIST_SELECT = `
  id,
  created_at,
  product:products!product_id (
    *,
    seller:profiles!seller_id (
      id,
      name,
      department,
      campus_year,
      rating,
      verified
    )
  )
`;

export const getWishlist = asyncHandler(async (req, res) => {
  const { data, error } = await req.supabase
    .from('wishlists')
    .select(WISHLIST_SELECT)
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false });

  if (error) {
    throw new AppError(error.message, 500, 'WISHLIST_FETCH_FAILED');
  }

  const items = (data || [])
    .map((row) => serializeProduct(row.product))
    .filter(Boolean);

  res.json({
    ok: true,
    items,
    productIds: items.map((item) => item.id),
  });
});

export const addToWishlist = asyncHandler(async (req, res) => {
  const productId = uuidParamSchema.parse(req.params.productId);

  const { error } = await req.supabase
    .from('wishlists')
    .upsert(
      { user_id: req.user.id, product_id: productId },
      { onConflict: 'user_id,product_id', ignoreDuplicates: true }
    );

  if (error) {
    throw new AppError(error.message, 400, 'WISHLIST_ADD_FAILED');
  }

  res.status(201).json({ ok: true, productId, saved: true });
});

export const removeFromWishlist = asyncHandler(async (req, res) => {
  const productId = uuidParamSchema.parse(req.params.productId);

  const { error } = await req.supabase
    .from('wishlists')
    .delete()
    .eq('user_id', req.user.id)
    .eq('product_id', productId);

  if (error) {
    throw new AppError(error.message, 400, 'WISHLIST_REMOVE_FAILED');
  }

  res.json({ ok: true, productId, saved: false });
});

export const toggleWishlist = asyncHandler(async (req, res) => {
  const productId = uuidParamSchema.parse(req.params.productId);

  const { data: existing } = await req.supabase
    .from('wishlists')
    .select('id')
    .eq('user_id', req.user.id)
    .eq('product_id', productId)
    .maybeSingle();

  if (existing) {
    const { error } = await req.supabase
      .from('wishlists')
      .delete()
      .eq('id', existing.id)
      .eq('user_id', req.user.id);
    if (error) {
      throw new AppError(error.message, 400, 'WISHLIST_REMOVE_FAILED');
    }
    return res.json({ ok: true, productId, saved: false });
  }

  const { error } = await req.supabase
    .from('wishlists')
    .insert({ user_id: req.user.id, product_id: productId });

  if (error) {
    throw new AppError(error.message, 400, 'WISHLIST_ADD_FAILED');
  }

  return res.status(201).json({ ok: true, productId, saved: true });
});
