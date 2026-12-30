import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, PackageSearch } from 'lucide-react';
import {
  getCategoryById,
  getConditionLabel,
  SORT_OPTIONS,
} from '../config/constants';
import { useMarketplace } from '../context/MarketplaceContext';
import FilterPanel from '../components/marketplace/FilterPanel';
import ProductGrid from '../components/marketplace/ProductGrid';
import { Button, EmptyState, Select } from '../components/ui';

export default function ExplorePage() {
  const { products, categoryCounts } = useMarketplace();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('min') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('max') || '');
  const [conditions, setConditions] = useState(() => {
    const raw = searchParams.get('condition');
    return raw ? raw.split(',').filter(Boolean) : [];
  });
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [hideSold, setHideSold] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync when navbar search or category link updates URL query params
  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
    setCategory(searchParams.get('category') || '');
    setSort(searchParams.get('sort') || 'newest');
  }, [searchParams]);

  const updateUrl = (overrides = {}) => {
    const next = {
      q: searchQuery,
      category,
      min: minPrice,
      max: maxPrice,
      condition: conditions.join(','),
      sort,
      ...overrides,
    };
    const params = new URLSearchParams();
    if (next.q?.trim()) params.set('q', next.q.trim());
    if (next.category) params.set('category', next.category);
    if (next.min) params.set('min', next.min);
    if (next.max) params.set('max', next.max);
    if (next.condition) params.set('condition', next.condition);
    if (next.sort && next.sort !== 'newest') params.set('sort', next.sort);
    setSearchParams(params, { replace: true });
  };

  const handleToggleCondition = (value) => {
    const next = conditions.includes(value)
      ? conditions.filter((c) => c !== value)
      : [...conditions, value];
    setConditions(next);
    updateUrl({ condition: next.join(',') });
  };

  const handleReset = () => {
    setSearchQuery('');
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setConditions([]);
    setSort('newest');
    setHideSold(false);
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const min = minPrice !== '' ? Number(minPrice) : null;
    const max = maxPrice !== '' ? Number(maxPrice) : null;

    const results = products.filter((item) => {
      if (hideSold && item.status === 'sold') return false;
      if (category && item.category !== category) return false;
      if (conditions.length > 0 && !conditions.includes(item.condition)) return false;
      if (min !== null && !Number.isNaN(min) && item.price < min) return false;
      if (max !== null && !Number.isNaN(max) && item.price > max) return false;
      if (q) {
        const haystack = [
          item.title,
          item.description,
          item.location,
          item.sellerName,
          getCategoryById(item.category).label,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...results].sort((a, b) => {
      switch (sort) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'popular':
          return (b.views || 0) - (a.views || 0);
        case 'newest':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });
  }, [products, searchQuery, category, minPrice, maxPrice, conditions, sort, hideSold]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || category || minPrice !== '' || maxPrice !== '' || conditions.length > 0 || hideSold
  );

  const activeFilterCount =
    (category ? 1 : 0) +
    (minPrice !== '' || maxPrice !== '' ? 1 : 0) +
    conditions.length +
    (hideSold ? 1 : 0);

  return (
    <div className="container-app py-8 sm:py-12">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Campus Marketplace
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-ink">
            {category ? getCategoryById(category).label : 'Explore Listings'}
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Showing <strong className="text-ink">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'listing' : 'listings'} across campus
          </p>
        </div>

        {/* Search + Sort Controls */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                updateUrl({ q: e.target.value });
              }}
              placeholder="Filter by keyword..."
              aria-label="Filter listings by keyword"
              className="h-11 w-full rounded-xl border border-border-strong bg-surface pl-10 pr-3.5 text-sm text-ink placeholder:text-ink-subtle focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>

          <div className="flex items-center gap-2">
            <Select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                updateUrl({ sort: e.target.value });
              }}
              options={SORT_OPTIONS}
              aria-label="Sort listings"
              containerClassName="w-full sm:w-48"
            />

            <Button
              variant="outline"
              onClick={() => setMobileFiltersOpen(true)}
              leftIcon={SlidersHorizontal}
              className="lg:hidden shrink-0 h-11"
            >
              Filters
              {activeFilterCount > 0 && (
                <span className="ml-1 rounded-full bg-brand-700 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-ink-muted">Active:</span>
          {searchQuery.trim() && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                updateUrl({ q: '' });
              }}
              className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 hover:bg-brand-100"
            >
              &ldquo;{searchQuery.trim()}&rdquo;
              <X className="h-3 w-3" />
            </button>
          )}
          {category && (
            <button
              type="button"
              onClick={() => {
                setCategory('');
                updateUrl({ category: '' });
              }}
              className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 hover:bg-brand-100"
            >
              {getCategoryById(category).label}
              <X className="h-3 w-3" />
            </button>
          )}
          {(minPrice !== '' || maxPrice !== '') && (
            <button
              type="button"
              onClick={() => {
                setMinPrice('');
                setMaxPrice('');
                updateUrl({ min: '', max: '' });
              }}
              className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 hover:bg-brand-100"
            >
              ${minPrice || '0'} – {maxPrice ? `$${maxPrice}` : 'Any'}
              <X className="h-3 w-3" />
            </button>
          )}
          {conditions.map((cond) => (
            <button
              key={cond}
              type="button"
              onClick={() => handleToggleCondition(cond)}
              className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 hover:bg-brand-100"
            >
              {getConditionLabel(cond)}
              <X className="h-3 w-3" />
            </button>
          ))}
          {hideSold && (
            <button
              type="button"
              onClick={() => setHideSold(false)}
              className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 hover:bg-brand-100"
            >
              Hide sold
              <X className="h-3 w-3" />
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-ink-muted underline hover:text-ink"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-surface p-5 shadow-card">
            <FilterPanel
              category={category}
              onCategoryChange={(val) => {
                setCategory(val);
                updateUrl({ category: val });
              }}
              minPrice={minPrice}
              maxPrice={maxPrice}
              onMinPriceChange={(val) => {
                setMinPrice(val);
                updateUrl({ min: val });
              }}
              onMaxPriceChange={(val) => {
                setMaxPrice(val);
                updateUrl({ max: val });
              }}
              conditions={conditions}
              onToggleCondition={handleToggleCondition}
              hideSold={hideSold}
              onHideSoldChange={setHideSold}
              onReset={handleReset}
              hasActiveFilters={hasActiveFilters}
              categoryCounts={categoryCounts}
            />
          </div>
        </aside>

        {/* Results */}
        <div>
          {filteredProducts.length > 0 ? (
            <ProductGrid
              products={filteredProducts}
              columns="grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
            />
          ) : (
            <EmptyState
              icon={PackageSearch}
              title="No matching listings found"
              description="Try adjusting your search keywords, widening your price range, or clearing some filters."
              action={
                <Button onClick={handleReset} variant="primary">
                  Reset All Filters
                </Button>
              }
            />
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden animate-fade-in">
          <div
            className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 className="font-display text-lg font-bold text-ink">Filter Listings</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="rounded-lg p-1.5 text-ink-muted hover:bg-subtle hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilterPanel
                category={category}
                onCategoryChange={(val) => {
                  setCategory(val);
                  updateUrl({ category: val });
                }}
                minPrice={minPrice}
                maxPrice={maxPrice}
                onMinPriceChange={(val) => {
                  setMinPrice(val);
                  updateUrl({ min: val });
                }}
                onMaxPriceChange={(val) => {
                  setMaxPrice(val);
                  updateUrl({ max: val });
                }}
                conditions={conditions}
                onToggleCondition={handleToggleCondition}
                hideSold={hideSold}
                onHideSoldChange={setHideSold}
                onReset={handleReset}
                hasActiveFilters={hasActiveFilters}
                categoryCounts={categoryCounts}
              />
            </div>
            <div className="border-t border-border p-4">
              <Button fullWidth onClick={() => setMobileFiltersOpen(false)}>
                Show {filteredProducts.length} Results
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
