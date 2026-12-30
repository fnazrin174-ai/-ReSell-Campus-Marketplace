import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Package,
  Heart,
  Eye,
  CheckCircle2,
  Pencil,
  Trash2,
  ExternalLink,
  RotateCcw,
  User,
  Clock,
} from 'lucide-react';
import { getCategoryById, LISTING_STATUSES } from '../config/constants';
import { formatPrice, formatRelativeTime } from '../utils/formatters';
import { handleImageError } from '../utils/imageFallback';
import { useAuth } from '../context/AuthContext';
import { useMarketplace } from '../context/MarketplaceContext';
import { useToast } from '../context/ToastContext';
import {
  Avatar,
  Badge,
  Button,
  DemoBanner,
  EmptyState,
  Modal,
  Select,
} from '../components/ui';

const STATUS_BADGE = {
  available: { variant: 'success', label: 'Available' },
  reserved: { variant: 'warning', label: 'Reserved' },
  sold: { variant: 'dark', label: 'Sold' },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    myListings,
    wishlistProducts,
    setProductStatus,
    deleteProduct,
    resetDemoData,
  } = useMarketplace();
  const toast = useToast();

  const [tab, setTab] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [resetOpen, setResetOpen] = useState(false);

  const stats = useMemo(() => {
    const available = myListings.filter((i) => i.status === 'available').length;
    const reserved = myListings.filter((i) => i.status === 'reserved').length;
    const sold = myListings.filter((i) => i.status === 'sold').length;
    const views = myListings.reduce((sum, i) => sum + (i.views || 0), 0);
    return { total: myListings.length, available, reserved, sold, views };
  }, [myListings]);

  const filtered = useMemo(() => {
    const list =
      tab === 'all' ? myListings : myListings.filter((item) => item.status === tab);
    return [...list].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }, [myListings, tab]);

  const handleStatusChange = (id, status) => {
    setProductStatus(id, status);
    const label = LISTING_STATUSES.find((s) => s.value === status)?.label || status;
    toast.success(`Listing status updated to ${label}.`);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteProduct(deleteTarget.id);
    setDeleteTarget(null);
    toast.success('Listing deleted.');
  };

  const handleResetDemo = () => {
    resetDemoData();
    setResetOpen(false);
    toast.info('Sample marketplace listings restored.');
  };

  const TABS = [
    { id: 'all', label: 'All Listings', count: stats.total },
    { id: 'available', label: 'Available', count: stats.available },
    { id: 'reserved', label: 'Reserved', count: stats.reserved },
    { id: 'sold', label: 'Sold', count: stats.sold },
  ];

  return (
    <div className="container-app py-8 sm:py-12 space-y-8">
      <DemoBanner compact />

      {/* Header */}
      <div className="flex flex-col gap-5 rounded-3xl border border-border bg-surface p-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4 min-w-0">
          <Avatar name={user?.name} size="xl" />
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Seller Dashboard
            </p>
            <h1 className="font-display text-2xl font-extrabold text-ink truncate sm:text-3xl">
              Hi, {user?.name?.split(' ')[0] || 'Student'}
            </h1>
            <p className="mt-0.5 truncate text-sm text-ink-secondary">
              {user?.department} · {user?.campusYear}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link to="/profile">
            <Button variant="outline" leftIcon={User}>
              Edit Profile
            </Button>
          </Link>
          <Link to="/sell">
            <Button leftIcon={Plus}>New Listing</Button>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Active
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <Package className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-ink">{stats.available}</p>
          <p className="mt-0.5 text-xs text-ink-muted">{stats.reserved} reserved</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Sold
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-ink">{stats.sold}</p>
          <p className="mt-0.5 text-xs text-ink-muted">Out of {stats.total} total</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Total Views
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
              <Eye className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-ink">{stats.views}</p>
          <p className="mt-0.5 text-xs text-ink-muted">Across your listings</p>
        </div>

        <Link
          to="/wishlist"
          className="rounded-2xl border border-border bg-surface p-5 shadow-card transition-all hover:border-brand-300 hover:shadow-card-hover"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Wishlist
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <Heart className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-ink">
            {wishlistProducts.length}
          </p>
          <p className="mt-0.5 text-xs font-medium text-brand-800">View saved items →</p>
        </Link>
      </div>

      {/* My Listings Section */}
      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-extrabold text-ink">My Listings</h2>
            <p className="text-sm text-ink-secondary">
              Manage pricing, update item status, or remove sold gear.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setResetOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restore demo sample data
          </button>
        </div>

        {/* Status Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide border-b border-border">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-brand-700 text-brand-800'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {t.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    active ? 'bg-brand-100 text-brand-900' : 'bg-subtle text-ink-muted'
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Listings List */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={Package}
            title={
              tab === 'all'
                ? 'You have not posted any listings yet'
                : `No ${tab} listings`
            }
            description={
              tab === 'all'
                ? 'Turn textbooks, electronics, or dorm furniture into extra cash by creating your first listing.'
                : 'Change a listing status or switch tabs to view your other items.'
            }
            action={
              tab === 'all' ? (
                <Link to="/sell">
                  <Button leftIcon={Plus}>Create Your First Listing</Button>
                </Link>
              ) : (
                <Button variant="outline" onClick={() => setTab('all')}>
                  Show All Listings
                </Button>
              )
            }
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => {
              const cat = getCategoryById(item.category);
              const badge = STATUS_BADGE[item.status] || STATUS_BADGE.available;
              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 shadow-card transition-colors hover:border-border-strong md:flex-row md:items-center"
                >
                  {/* Thumbnail + Title */}
                  <div className="flex flex-1 items-center gap-4 min-w-0">
                    <Link
                      to={`/products/${item.id}`}
                      className="h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-border bg-subtle"
                    >
                      <img
                        src={item.images?.[0]}
                        alt={item.title}
                        onError={(e) => handleImageError(e, item.title, cat.label)}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={badge.variant} size="sm" dot>
                          {badge.label}
                        </Badge>
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-700">
                          {cat.shortLabel}
                        </span>
                      </div>

                      <Link
                        to={`/products/${item.id}`}
                        className="block truncate text-sm font-bold text-ink hover:text-brand-800 sm:text-base"
                      >
                        {item.title}
                      </Link>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                        <span className="font-display text-sm font-extrabold text-ink">
                          {formatPrice(item.price)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" />
                          {item.views || 0} views
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          Updated {formatRelativeTime(item.updatedAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3 md:border-t-0 md:pt-0">
                    <Select
                      value={item.status}
                      onChange={(e) => handleStatusChange(item.id, e.target.value)}
                      options={LISTING_STATUSES}
                      aria-label={`Change status for ${item.title}`}
                      containerClassName="w-36"
                      className="h-9 text-xs font-semibold"
                    />
                    <Link to={`/products/${item.id}`}>
                      <Button variant="ghost" size="sm" aria-label="View listing" title="View">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link to={`/edit/${item.id}`}>
                      <Button variant="outline" size="sm" leftIcon={Pencil}>
                        Edit
                      </Button>
                    </Link>
                    <Button
                      variant="danger-outline"
                      size="sm"
                      onClick={() => setDeleteTarget(item)}
                      aria-label={`Delete ${item.title}`}
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Delete Modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete listing?"
        description="This immediately removes the item from the marketplace."
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-ink-secondary">
          Are you sure you want to delete{' '}
          <strong className="text-ink">{deleteTarget?.title}</strong>?
        </p>
      </Modal>

      {/* Reset Demo Data Modal */}
      <Modal
        isOpen={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Restore demo sample data?"
        description="This resets the seeded marketplace listings and default wishlist items."
        footer={
          <>
            <Button variant="ghost" onClick={() => setResetOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleResetDemo}>
              Restore Samples
            </Button>
          </>
        }
      >
        <p className="text-sm text-ink-secondary">
          Any custom listings you created or edits made in browser LocalStorage will be replaced by
          the original 16 sample campus items.
        </p>
      </Modal>
    </div>
  );
}
