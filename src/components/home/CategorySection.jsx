import { Link } from 'react-router-dom';
import {
  BookOpen,
  Laptop,
  Armchair,
  Bike,
  Shirt,
  Backpack,
  Dumbbell,
  Coffee,
  ArrowUpRight,
} from 'lucide-react';
import { CATEGORIES } from '../../config/constants';
import { useMarketplace } from '../../context/MarketplaceContext';

const ICONS = {
  BookOpen,
  Laptop,
  Armchair,
  Bike,
  Shirt,
  Backpack,
  Dumbbell,
  Coffee,
};

export default function CategorySection() {
  const { categoryCounts } = useMarketplace();

  return (
    <section className="section-padding">
      <div className="container-app">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Browse Categories
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Find exactly what your semester needs
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-800 hover:text-brand-600"
          >
            View all listings
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = ICONS[cat.icon] || BookOpen;
            const count = categoryCounts[cat.id] || 0;
            return (
              <Link
                key={cat.id}
                to={`/explore?category=${cat.id}`}
                className="group flex flex-col rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card-hover focus-ring"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${cat.accent}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-subtle px-2 py-0.5 text-[11px] font-semibold text-ink-muted">
                    {count} {count === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-ink group-hover:text-brand-800 sm:text-base">
                  {cat.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted line-clamp-2">
                  {cat.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
