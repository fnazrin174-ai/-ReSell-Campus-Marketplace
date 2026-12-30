import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import ProductGrid from '../marketplace/ProductGrid';

export default function FeaturedProducts() {
  const { products } = useMarketplace();
  const featured = products.filter((p) => p.featured && p.status !== 'sold').slice(0, 4);

  if (featured.length === 0) return null;

  return (
    <section className="section-padding border-y border-border bg-subtle/40">
      <div className="container-app">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end mb-8">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-700">
              <Sparkles className="h-3.5 w-3.5" />
              Featured Finds
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Top deals picked this week
            </h2>
          </div>
          <Link
            to="/explore?sort=popular"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:text-brand-600"
          >
            See most viewed
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ProductGrid products={featured} />
      </div>
    </section>
  );
}
