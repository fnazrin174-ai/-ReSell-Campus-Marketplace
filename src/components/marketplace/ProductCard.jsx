import { Link } from 'react-router-dom';
import { Heart, MapPin, Clock, Sparkles } from 'lucide-react';
import { getCategoryById, getConditionLabel } from '../../config/constants';
import {
  calculateDiscountPercent,
  formatPrice,
  formatRelativeTime,
} from '../../utils/formatters';
import { handleImageError } from '../../utils/imageFallback';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useToast } from '../../context/ToastContext';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';

export default function ProductCard({ product }) {
  const { isInWishlist, toggleWishlist } = useMarketplace();
  const toast = useToast();

  const saved = isInWishlist(product.id);
  const category = getCategoryById(product.category);
  const discount = calculateDiscountPercent(product.originalPrice, product.price);
  const isSold = product.status === 'sold';
  const isReserved = product.status === 'reserved';

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    if (added) {
      toast.success(`Saved "${product.title.slice(0, 32)}${product.title.length > 32 ? '…' : ''}" to wishlist`);
    } else {
      toast.info('Removed from wishlist');
    }
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card-hover focus-ring"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle">
        <img
          src={product.images?.[0]}
          alt={product.title}
          loading="lazy"
          onError={(e) => handleImageError(e, product.title, category.label)}
          className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            isSold ? 'grayscale-[45%] opacity-75' : ''
          }`}
        />

        {/* Top-left Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {isSold && <Badge variant="dark" size="sm">SOLD</Badge>}
          {!isSold && isReserved && (
            <Badge variant="warning" size="sm" dot>
              Reserved
            </Badge>
          )}
          {!isSold && !isReserved && product.featured && (
            <Badge variant="accent" size="sm">
              <Sparkles className="h-3 w-3" />
              Featured
            </Badge>
          )}
          {!isSold && discount && discount >= 25 && (
            <Badge variant="brand" size="sm">
              -{discount}%
            </Badge>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-all focus-ring ${
            saved
              ? 'border-red-200 bg-white text-red-500 shadow-sm'
              : 'border-white/60 bg-white/85 text-ink-secondary hover:bg-white hover:text-red-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
        </button>

        {/* Bottom condition pill */}
        <span className="absolute bottom-2.5 left-3 rounded-full bg-ink/70 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
          {getConditionLabel(product.condition)}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className={`font-display text-lg font-extrabold ${isSold ? 'text-ink-muted line-through' : 'text-ink'}`}>
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && !isSold && (
              <span className="text-xs text-ink-subtle line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-700">
            {category.shortLabel}
          </span>
        </div>

        <h3 className="mt-1.5 line-clamp-2 text-sm font-semibold leading-snug text-ink group-hover:text-brand-800 transition-colors">
          {product.title}
        </h3>

        <div className="mt-auto pt-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
              <span className="truncate">{product.location}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-ink-subtle" />
              {formatRelativeTime(product.createdAt)}
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <Avatar name={product.sellerName} size="xs" />
              <span className="truncate text-xs font-medium text-ink-secondary">
                {product.sellerName}
              </span>
            </div>
            {product.negotiable && !isSold && (
              <span className="text-[11px] font-medium text-ink-muted">OBO</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
