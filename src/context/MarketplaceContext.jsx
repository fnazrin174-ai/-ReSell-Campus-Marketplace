import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../config/constants';
import { SEED_PRODUCTS } from '../data/seedProducts';
import { generateId } from '../utils/formatters';
import { readStorage, writeStorage } from '../utils/storage';
import { useAuth } from './AuthContext';

const MarketplaceContext = createContext(null);

function loadProducts() {
  const existing = readStorage(STORAGE_KEYS.PRODUCTS, null);
  if (Array.isArray(existing) && existing.length > 0) {
    return existing;
  }
  writeStorage(STORAGE_KEYS.PRODUCTS, SEED_PRODUCTS);
  return SEED_PRODUCTS;
}

function loadWishlists() {
  const existing = readStorage(STORAGE_KEYS.WISHLISTS, null);
  if (existing && typeof existing === 'object') {
    return existing;
  }
  return {
    guest: ['prod_macbook_air_m2', 'prod_commuter_bike'],
    user_maya: ['prod_sony_wh1000xm4', 'prod_commuter_bike', 'prod_ergonomic_chair'],
  };
}

export function MarketplaceProvider({ children }) {
  const { user } = useAuth();
  const [products, setProducts] = useState(loadProducts);
  const [wishlistsByUser, setWishlistsByUser] = useState(loadWishlists);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.PRODUCTS, products);
  }, [products]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.WISHLISTS, wishlistsByUser);
  }, [wishlistsByUser]);

  const wishlistKey = user?.id || 'guest';

  const wishlistIds = useMemo(
    () => wishlistsByUser[wishlistKey] || [],
    [wishlistsByUser, wishlistKey]
  );

  const isInWishlist = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback(
    (productId) => {
      let added = false;
      setWishlistsByUser((prev) => {
        const current = prev[wishlistKey] || [];
        if (current.includes(productId)) {
          added = false;
          return {
            ...prev,
            [wishlistKey]: current.filter((id) => id !== productId),
          };
        }
        added = true;
        return {
          ...prev,
          [wishlistKey]: [productId, ...current],
        };
      });
      return added;
    },
    [wishlistKey]
  );

  const addProduct = useCallback(
    (data) => {
      const now = new Date().toISOString();
      const newProduct = {
        id: generateId('prod'),
        title: data.title.trim(),
        description: data.description.trim(),
        price: Number(data.price),
        originalPrice: data.originalPrice ? Number(data.originalPrice) : null,
        category: data.category,
        condition: data.condition,
        status: 'available',
        location: data.location,
        images: data.images,
        negotiable: Boolean(data.negotiable),
        sellerId: user?.id || 'guest',
        sellerName: user?.name || 'Campus Student',
        sellerDepartment: user
          ? `${user.department || 'Student'} · ${user.campusYear || 'Campus'}`
          : 'Student Member',
        sellerRating: user?.rating || 5.0,
        sellerVerified: Boolean(user?.verified),
        featured: false,
        views: 1,
        createdAt: now,
        updatedAt: now,
      };
      setProducts((prev) => [newProduct, ...prev]);
      return newProduct;
    },
    [user]
  );

  const updateProduct = useCallback((id, updates) => {
    let updatedItem = null;
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        updatedItem = {
          ...item,
          ...updates,
          price: updates.price !== undefined ? Number(updates.price) : item.price,
          originalPrice:
            updates.originalPrice === '' || updates.originalPrice === null
              ? null
              : updates.originalPrice !== undefined
              ? Number(updates.originalPrice)
              : item.originalPrice,
          updatedAt: new Date().toISOString(),
        };
        return updatedItem;
      })
    );
    return updatedItem;
  }, []);

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    setWishlistsByUser((prev) => {
      const next = {};
      Object.keys(prev).forEach((k) => {
        next[k] = (prev[k] || []).filter((pid) => pid !== id);
      });
      return next;
    });
  }, []);

  const setProductStatus = useCallback(
    (id, status) => updateProduct(id, { status }),
    [updateProduct]
  );

  const incrementViews = useCallback((id) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, views: (item.views || 0) + 1 } : item))
    );
  }, []);

  const getProductById = useCallback(
    (id) => products.find((item) => item.id === id) || null,
    [products]
  );

  const resetDemoData = useCallback(() => {
    setProducts(SEED_PRODUCTS);
    setWishlistsByUser({
      guest: ['prod_macbook_air_m2', 'prod_commuter_bike'],
      user_maya: ['prod_sony_wh1000xm4', 'prod_commuter_bike', 'prod_ergonomic_chair'],
    });
  }, []);

  const myListings = useMemo(() => {
    if (!user) return [];
    return products.filter((item) => item.sellerId === user.id);
  }, [products, user]);

  const wishlistProducts = useMemo(
    () =>
      wishlistIds
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean),
    [wishlistIds, products]
  );

  const categoryCounts = useMemo(() => {
    const counts = {};
    products.forEach((p) => {
      if (p.status !== 'sold') {
        counts[p.category] = (counts[p.category] || 0) + 1;
      }
    });
    return counts;
  }, [products]);

  const value = useMemo(
    () => ({
      products,
      myListings,
      wishlistIds,
      wishlistProducts,
      categoryCounts,
      isInWishlist,
      toggleWishlist,
      addProduct,
      updateProduct,
      deleteProduct,
      setProductStatus,
      incrementViews,
      getProductById,
      resetDemoData,
    }),
    [
      products,
      myListings,
      wishlistIds,
      wishlistProducts,
      categoryCounts,
      isInWishlist,
      toggleWishlist,
      addProduct,
      updateProduct,
      deleteProduct,
      setProductStatus,
      incrementViews,
      getProductById,
      resetDemoData,
    ]
  );

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return ctx;
}
