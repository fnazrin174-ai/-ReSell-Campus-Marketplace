import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import ProductGrid from '../marketplace/ProductGrid';
import Button from '../ui/Button';

export default function RecentProducts() {
  const { products } = useMarketplace();
  const recent = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8);

  return (
    <section className="section-padding">
      <div className="container-app">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end mb-8">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-700">
              <Clock className="h-3.5 w-3.5" />
              Freshly Posted
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Recently listed on campus
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:text-brand-600"
          >
            Browse all {products.length} items
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ProductGrid products={recent} />

        <div className="mt-10 flex justify-center">
          <Link to="/explore">
            <Button variant="outline" size="lg" rightIcon={ArrowRight}>
              Explore Full Marketplace
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
