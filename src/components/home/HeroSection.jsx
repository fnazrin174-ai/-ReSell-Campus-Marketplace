import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, ShieldCheck, Zap, Leaf, MapPin } from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatPrice } from '../../utils/formatters';
import { handleImageError } from '../../utils/imageFallback';
import Button from '../ui/Button';

const QUICK_TAGS = [
  { label: 'MacBook', query: 'MacBook' },
  { label: 'Textbooks', category: 'textbooks' },
  { label: 'Headphones', query: 'Headphones' },
  { label: 'Desk Chair', category: 'furniture' },
  { label: 'Bikes', category: 'bikes' },
];

export default function HeroSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { products } = useMarketplace();

  const available = products.filter((p) => p.status === 'available');
  const spotlight = available.slice(0, 3);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore');
  };

  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-brand-50/70 via-canvas to-canvas">
      {/* Subtle decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-100/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent-100/60 blur-3xl"
      />

      <div className="container-app relative py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-800 shadow-sm">
              <Leaf className="h-3.5 w-3.5 text-brand-600" />
              Built exclusively for campus life
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Buy smart. Sell fast.{' '}
              <span className="text-brand-700">Right on campus.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Trade textbooks, laptops, bikes, and dorm essentials directly with fellow students.
              Skip shipping fees, avoid sketchy meetups, and turn last semester&apos;s gear into cash.
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2 rounded-2xl border border-border-strong bg-surface p-2 shadow-card sm:flex-row sm:items-center max-w-xl"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Try &quot;calculus textbook&quot; or &quot;monitor&quot;..."
                  aria-label="Search campus listings"
                  className="h-11 w-full rounded-xl bg-transparent pl-11 pr-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
                />
              </div>
              <Button type="submit" size="md" rightIcon={ArrowRight} className="shrink-0">
                Search
              </Button>
            </form>

            {/* Quick Search Chips */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-ink-muted">Trending:</span>
              {QUICK_TAGS.map((tag) => (
                <Link
                  key={tag.label}
                  to={
                    tag.category
                      ? `/explore?category=${tag.category}`
                      : `/explore?q=${encodeURIComponent(tag.query)}`
                  }
                  className="rounded-full border border-border bg-surface px-3 py-1 font-medium text-ink-secondary transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800"
                >
                  {tag.label}
                </Link>
              ))}
            </div>

            {/* Trust Stats */}
            <div className="flex flex-wrap gap-x-8 gap-y-4 pt-3 border-t border-border/80 max-w-xl">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Zap className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{available.length}+ Live</p>
                  <p className="text-xs text-ink-muted">Active campus listings</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">Zero Fees</p>
                  <p className="text-xs text-ink-muted">Keep 100% of your sale</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">8 Safe Spots</p>
                  <p className="text-xs text-ink-muted">Campus meetup hubs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Curated Preview Stack */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {spotlight[0] && (
                <Link
                  to={`/products/${spotlight[0].id}`}
                  className="col-span-2 group overflow-hidden rounded-3xl border border-border bg-surface shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-subtle">
                    <img
                      src={spotlight[0].images?.[0]}
                      alt={spotlight[0].title}
                      onError={(e) => handleImageError(e, spotlight[0].title, 'Featured')}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-brand-800 shadow-sm">
                      Campus Pick
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-ink">{spotlight[0].title}</p>
                      <p className="truncate text-xs text-ink-muted">{spotlight[0].location}</p>
                    </div>
                    <span className="shrink-0 font-display text-lg font-extrabold text-brand-800">
                      {formatPrice(spotlight[0].price)}
                    </span>
                  </div>
                </Link>
              )}

              {spotlight.slice(1, 3).map((item) => (
                <Link
                  key={item.id}
                  to={`/products/${item.id}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-subtle">
                    <img
                      src={item.images?.[0]}
                      alt={item.title}
                      onError={(e) => handleImageError(e, item.title, 'Campus')}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p className="truncate text-xs font-semibold text-ink">{item.title}</p>
                    <p className="mt-0.5 font-display text-sm font-extrabold text-brand-800">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
