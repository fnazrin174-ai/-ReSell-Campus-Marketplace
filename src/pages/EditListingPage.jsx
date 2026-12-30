import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldAlert, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useMarketplace } from '../context/MarketplaceContext';
import { useToast } from '../context/ToastContext';
import ListingForm from '../components/marketplace/ListingForm';
import { Badge, Button, EmptyState, Modal } from '../components/ui';

export default function EditListingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getProductById, updateProduct, deleteProduct, setProductStatus } = useMarketplace();
  const toast = useToast();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const product = getProductById(id);

  if (!product) {
    return (
      <div className="container-app py-16">
        <EmptyState
          icon={ShieldAlert}
          title="Listing not found"
          description="We couldn't find the listing you're trying to edit."
          action={
            <Link to="/dashboard">
              <Button leftIcon={ArrowLeft}>Back to Dashboard</Button>
            </Link>
          }
        />
      </div>
    );
  }

  if (product.sellerId !== user?.id) {
    return (
      <div className="container-app py-16">
        <EmptyState
          icon={ShieldAlert}
          title="You don't own this listing"
          description="In demo mode, you can only edit or delete listings created by your signed-in account."
          action={
            <Link to={`/products/${product.id}`}>
              <Button leftIcon={ArrowLeft}>View Listing</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const isSold = product.status === 'sold';

  const handleSave = (values) => {
    updateProduct(product.id, values);
    toast.success('Listing updated!');
    navigate(`/products/${product.id}`);
  };

  const handleToggleSold = () => {
    const nextStatus = isSold ? 'available' : 'sold';
    setProductStatus(product.id, nextStatus);
    toast.success(nextStatus === 'sold' ? 'Marked as Sold.' : 'Marked as Available again.');
  };

  const handleDelete = () => {
    deleteProduct(product.id);
    setDeleteOpen(false);
    toast.success('Listing deleted.');
    navigate('/dashboard');
  };

  return (
    <div className="container-app py-8 sm:py-12">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-800 hover:underline mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Dashboard
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-3xl font-extrabold text-ink">Edit listing</h1>
            <Badge variant={isSold ? 'dark' : product.status === 'reserved' ? 'warning' : 'success'} dot>
              {product.status === 'sold'
                ? 'Sold'
                : product.status === 'reserved'
                ? 'Reserved'
                : 'Available'}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-ink-secondary truncate max-w-xl">{product.title}</p>
        </div>

        <Button
          variant={isSold ? 'secondary' : 'outline'}
          leftIcon={CheckCircle2}
          onClick={handleToggleSold}
        >
          {isSold ? 'Mark as Available' : 'Mark as Sold'}
        </Button>
      </div>

      <ListingForm
        initialValues={product}
        onSubmit={handleSave}
        submitLabel="Save Changes"
        onCancel={() => navigate(`/products/${product.id}`)}
        sellerName={user?.name || 'You'}
        extraActions={
          <Button
            variant="danger-outline"
            leftIcon={Trash2}
            onClick={() => setDeleteOpen(true)}
          >
            Delete
          </Button>
        }
      />

      <Modal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Delete listing?"
        description="This will remove the item from your listings and the marketplace."
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete Permanently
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
