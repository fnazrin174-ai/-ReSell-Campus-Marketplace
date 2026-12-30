import { RotateCcw } from 'lucide-react';
import { CATEGORIES, CONDITIONS } from '../../config/constants';
import Button from '../ui/Button';

export default function FilterPanel({
  category,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  conditions,
  onToggleCondition,
  hideSold,
  onHideSoldChange,
  onReset,
  hasActiveFilters,
  categoryCounts = {},
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-bold text-ink">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-900"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset all
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
          Category
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onCategoryChange('')}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
              category === ''
                ? 'bg-brand-50 font-semibold text-brand-800'
                : 'text-ink-secondary hover:bg-subtle hover:text-ink'
            }`}
          >
            <span>All Categories</span>
          </button>
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            const count = categoryCounts[cat.id] || 0;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  active
                    ? 'bg-brand-50 font-semibold text-brand-800'
                    : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    active ? 'bg-brand-100 text-brand-900' : 'bg-subtle text-ink-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t border-border pt-5">
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
          Price Range ($)
        </h3>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="filter-min-price" className="mb-1 block text-xs text-ink-muted">
              Min
            </label>
            <input
              id="filter-min-price"
              type="number"
              min="0"
              placeholder="0"
              value={minPrice}
              onChange={(e) => onMinPriceChange(e.target.value)}
              className="h-10 w-full rounded-xl border border-border-strong bg-surface px-3 text-sm text-ink focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <div>
            <label htmlFor="filter-max-price" className="mb-1 block text-xs text-ink-muted">
              Max
            </label>
            <input
              id="filter-max-price"
              type="number"
              min="0"
              placeholder="Any"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(e.target.value)}
              className="h-10 w-full rounded-xl border border-border-strong bg-surface px-3 text-sm text-ink focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {[
            { label: 'Under $50', min: '', max: '50' },
            { label: '$50–$150', min: '50', max: '150' },
            { label: '$150+', min: '150', max: '' },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                onMinPriceChange(preset.min);
                onMaxPriceChange(preset.max);
              }}
              className="rounded-lg border border-border bg-subtle/60 px-2.5 py-1 text-[11px] font-medium text-ink-secondary hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div className="border-t border-border pt-5">
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
          Condition
        </h3>
        <div className="space-y-2">
          {CONDITIONS.map((cond) => {
            const checked = conditions.includes(cond.value);
            return (
              <label
                key={cond.value}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-sm text-ink-secondary hover:text-ink"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleCondition(cond.value)}
                  className="h-4 w-4 rounded border-border-strong text-brand-700 focus:ring-brand-600"
                />
                <span className={checked ? 'font-medium text-ink' : ''}>{cond.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <div className="border-t border-border pt-5">
        <label className="flex cursor-pointer items-center justify-between gap-3">
          <span className="text-sm font-medium text-ink">Hide sold items</span>
          <input
            type="checkbox"
            checked={hideSold}
            onChange={(e) => onHideSoldChange(e.target.checked)}
            className="h-4 w-4 rounded border-border-strong text-brand-700 focus:ring-brand-600"
          />
        </label>
      </div>

      {hasActiveFilters && (
        <Button variant="outline" size="sm" fullWidth onClick={onReset}>
          Clear All Filters
        </Button>
      )}
    </div>
  );
}
