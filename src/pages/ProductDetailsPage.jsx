import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  MapPin,
  Clock,
  Eye,
  ShieldCheck,
  MessageCircle,
  CheckCircle2,
  Pencil,
  Trash2,
  Star,
  Share2,
  ChevronRight,
  PackageX,
} from 'lucide-react';
import {
  getCategoryById,
  getConditionLabel,
} from '../config/constants';
import {
  calculateDiscountPercent,
  formatPrice,
  formatRelativeTime,
} from '../utils/formatters';
import { useAuth } from '../context/AuthContext';
import { useMarketplace } from '../context/MarketplaceContext';
import { useToast } from '../context/ToastContext';
import ImageGallery from '../components/marketplace/ImageGallery';
import ProductGrid from '../components/marketplace/ProductGrid';
import {
  Avatar,
  Badge,
  Button,
  EmptyState,
  Modal,
  Textarea,
} from '../components/ui';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    products,
    getProductById,
    isInWishlist,
    toggleWishlist,
    incrementViews,
    setProductStatus,
    deleteProduct,
  } = useMarketplace();
  const toast = useToast();

  const product = getProductById(id);
  const viewedRef = useRef(null);

  const [contactOpen, setContactOpen] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  useEffect(() => {
    if (product && viewedRef.current !== product.id) {
      viewedRef.current = product.id;
      incrementViews(product.id);
    }
  }, [product, incrementViews]);

  if (!product) {
    return (
      <div className="container-app py-16">
        <EmptyState
          icon={PackageX}
          title="Listing not found"
          description="This item may have been removed or sold by the seller."
          action={
            <Link to="/explore">
              <Button leftIcon={ArrowLeft}>Back to Marketplace</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const category = getCategoryById(product.category);
  const saved = isInWishlist(product.id);
  const isOwner = user && user.id === product.sellerId;
  const isSold = product.status === 'sold';
  const isReserved = product.status === 'reserved';
  const discount = calculateDiscountPercent(product.originalPrice, product.price);

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product.id);
    toast[added ? 'success' : 'info'](
      added ? 'Saved to your wishlist!' : 'Removed from wishlist.'
    );
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Listing link copied to clipboard!');
    } catch {
      toast.info('Copy this page URL from your browser address bar.');
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (messageText.trim().length < 5) {
      toast.error('Write a short message to the seller first.');
      return;
    }
    setContactOpen(false);
    setMessageText('');
    toast.success(`Demo message sent to ${product.sellerName}! (Real messaging arrives in Stage 2.)`);
  };

  const handleToggleSold = () => {
    const nextStatus = isSold ? 'available' : 'sold';
    setProductStatus(product.id, nextStatus);
    toast.success(nextStatus === 'sold' ? 'Marked listing as Sold!' : 'Listing is available again.');
  };

  const handleDelete = () => {
    deleteProduct(product.id);
    setDeleteModalOpen(false);
    toast.success('Listing deleted.');
    navigate('/dashboard');
  };

  return (
    <div className="container-app py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-muted"
      >
        <Link to="/" className="hover:text-brand-800">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/explore" className="hover:text-brand-800">
          Explore
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/explore?category=${product.category}`} className="hover:text-brand-800">
          {category.label}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate max-w-[220px] text-ink">{product.title}</span>
      </nav>

      {/* Main Split */}
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Gallery */}
        <div className="lg:col-span-7">
          <ImageGallery
            images={product.images}
            title={product.title}
            categoryLabel={category.label}
          />

          {/* Description Card */}
          <div className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-card">
            <h2 className="font-display text-lg font-bold text-ink">About this item</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink-secondary">
              {product.description}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5 sm:grid-cols-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  Category
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">{category.label}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  Condition
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {getConditionLabel(product.condition)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  Meetup Hub
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">{product.location}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  Price Type
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {product.negotiable ? 'Negotiable (OBO)' : 'Firm Price'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Info & Actions */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-card space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={isSold ? 'dark' : isReserved ? 'warning' : 'success'} dot>
                  {isSold ? 'Sold' : isReserved ? 'Reserved' : 'Available'}
                </Badge>
                <Badge variant="default">{getConditionLabel(product.condition)}</Badge>
              </div>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share listing"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-ink-secondary hover:bg-subtle hover:text-ink"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>

            <div>
              <h1 className="font-display text-2xl font-extrabold leading-tight text-ink sm:text-[1.7rem]">
                {product.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                <span
                  className={`font-display text-3xl font-extrabold ${
                    isSold ? 'text-ink-muted line-through' : 'text-brand-800'
                  }`}
                >
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-base text-ink-subtle line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {discount && !isSold && (
                  <Badge variant="brand" size="sm">
                    Save {discount}%
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-brand-700" />
                {product.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-ink-subtle" />
                Posted {formatRelativeTime(product.createdAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-4 w-4 text-ink-subtle" />
                {product.views || 0} views
              </span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              {isOwner ? (
                <>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link to={`/edit/${product.id}`}>
                      <Button fullWidth variant="outline" leftIcon={Pencil}>
                        Edit Listing
                      </Button>
                    </Link>
                    <Button
                      fullWidth
                      variant={isSold ? 'secondary' : 'primary'}
                      leftIcon={CheckCircle2}
                      onClick={handleToggleSold}
                    >
                      {isSold ? 'Mark Available' : 'Mark as Sold'}
                    </Button>
                  </div>
                  <Button
                    fullWidth
                    variant="danger-outline"
                    leftIcon={Trash2}
                    onClick={() => setDeleteModalOpen(true)}
                  >
                    Delete Listing
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    fullWidth
                    size="lg"
                    disabled={isSold}
                    leftIcon={MessageCircle}
                    onClick={() => {
                      setMessageText(
                        `Hi ${product.sellerName.split(' ')[0]}, is "${product.title}" still available? I can meet at ${product.location}.`
                      );
                      setContactOpen(true);
                    }}
                  >
                    {isSold ? 'Item Already Sold' : 'Message Seller'}
                  </Button>
                  <Button
                    fullWidth
                    size="lg"
                    variant={saved ? 'secondary' : 'outline'}
                    leftIcon={Heart}
                    onClick={handleToggleWishlist}
                    className={saved ? 'text-red-600 border-red-200 bg-red-50 hover:bg-red-100' : ''}
                  >
                    {saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Seller Card */}
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-3">
              Seller Info
            </p>
            <div className="flex items-center gap-3.5">
              <Avatar name={product.sellerName} size="lg" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="truncate font-bold text-ink">{product.sellerName}</p>
                  {product.sellerVerified && (
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-brand-700"
                      title="Verified Campus Student (Demo)"
                    />
                  )}
                </div>
                <p className="truncate text-xs text-ink-secondary">{product.sellerDepartment}</p>
                <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{Number(product.sellerRating || 5).toFixed(1)}</span>
                  <span className="font-normal text-ink-muted">· Typical reply &lt; 1 hr</span>
                </div>
              </div>
            </div>
          </div>

          {/* Safety Tips */}
          <div className="rounded-2xl border border-brand-200/80 bg-brand-50/70 p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-800" />
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-brand-900">Campus Meetup Safety</h3>
                <ul className="space-y-1 text-xs text-brand-900/85">
                  <li>• Meet during daylight in busy spots like {product.location}.</li>
                  <li>• Inspect electronics, keys, or pages thoroughly before paying.</li>
                  <li>• Never wire deposits ahead of seeing the item in person.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Listings */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-border pt-12">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
                Similar Items
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-ink">
                More in {category.label}
              </h2>
            </div>
            <Link
              to={`/explore?category=${product.category}`}
              className="text-sm font-semibold text-brand-800 hover:underline"
            >
              View all
            </Link>
          </div>
          <ProductGrid products={related} />
        </section>
      )}

      {/* Contact Seller Demo Modal */}
      <Modal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        title={`Message ${product.sellerName}`}
        description="Frontend demo: real-time buyer–seller messaging will be connected in Stage 2."
        footer={
          <>
            <Button variant="ghost" onClick={() => setContactOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSendMessage}>Send Demo Message</Button>
          </>
        }
      >
        <form onSubmit={handleSendMessage} className="space-y-4">
          <div className="rounded-xl border border-border bg-subtle/50 p-3 text-xs text-ink-secondary">
            Regarding: <strong className="text-ink">{product.title}</strong> ({formatPrice(product.price)})
          </div>
          <Textarea
            label="Your Message"
            rows={4}
            maxLength={500}
            showCount
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder="Ask about availability, pickup time, or condition..."
          />
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete this listing?"
        description="This action removes the listing from your demo marketplace immediately."
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete Listing
            </Button>
          </>
        }
      >
        <p className="text-sm text-ink-secondary">
          Are you sure you want to delete <strong className="text-ink">{product.title}</strong>?
        </p>
      </Modal>
    </div>
  );
}
