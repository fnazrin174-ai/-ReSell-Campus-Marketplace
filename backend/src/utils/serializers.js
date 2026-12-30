export function serializeProfile(row) {
  if (!row) return null;
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    campusYear: row.campus_year,
    department: row.department,
    dorm: row.dorm || '',
    phone: row.phone || '',
    bio: row.bio || '',
    avatarUrl: row.avatar_url || null,
    verified: Boolean(row.verified),
    rating: Number(row.rating ?? 5.0),
    completedSales: Number(row.completed_sales ?? 0),
    joinedAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function serializeProduct(row) {
  if (!row) return null;
  const seller = row.seller || row.profiles || null;
  const department = seller?.department || 'Student';
  const campusYear = seller?.campus_year || 'Campus';

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    price: Number(row.price),
    originalPrice: row.original_price !== null && row.original_price !== undefined
      ? Number(row.original_price)
      : null,
    category: row.category,
    condition: row.condition,
    status: row.status,
    location: row.location,
    images: Array.isArray(row.images) ? row.images : [],
    negotiable: Boolean(row.negotiable),
    featured: Boolean(row.featured),
    views: Number(row.views ?? 0),
    sellerId: row.seller_id,
    sellerName: seller?.name || 'Campus Student',
    sellerDepartment: `${department} · ${campusYear}`,
    sellerRating: Number(seller?.rating ?? 5.0),
    sellerVerified: Boolean(seller?.verified),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
