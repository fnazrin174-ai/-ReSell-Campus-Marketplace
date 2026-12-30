import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { useAuth } from '../context/AuthContext';
import ProductGrid from '../components/marketplace/ProductGrid';
import { Button, EmptyState } from '../components/ui';

export default function WishlistPage() {
  const { wishlistProducts } = useMarketplace();
  const { isAuthenticated } = useAuth();

  return (
    <div className="container-app py-8 sm:py-12">
      <div className="mb-8 flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600">
            <Heart className="h-3.5 w-3.5 fill-current" />
            Saved Favorites
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-ink">My Wishlist</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            {wishlistProducts.length}{' '}
            {wishlistProducts.length === 1 ? 'item saved' : 'items saved'} locally
            {!isAuthenticated && (
              <>
                {' '}
                ·{' '}
                <Link to="/login" className="font-semibold text-brand-800 hover:underline">
                  Log in
                </Link>{' '}
                to tie favorites to your demo profile
              </>
            )}
          </p>
        </div>

        <Link to="/explore">
          <Button variant="outline" rightIcon={ArrowRight}>
            Browse More Items
          </Button>
        </Link>
      </div>

      {wishlistProducts.length > 0 ? (
        <ProductGrid products={wishlistProducts} />
      ) : (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Tap the heart icon on any textbook, laptop, or dorm essential to bookmark it for later."
          action={
            <Link to="/explore">
              <Button rightIcon={ArrowRight}>Explore Marketplace</Button>
            </Link>
          }
        />
      )}
    </div>
  );
}
