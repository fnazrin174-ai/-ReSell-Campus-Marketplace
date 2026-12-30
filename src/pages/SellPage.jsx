import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useMarketplace } from '../context/MarketplaceContext';
import { useToast } from '../context/ToastContext';
import ListingForm from '../components/marketplace/ListingForm';

export default function SellPage() {
  const { user } = useAuth();
  const { addProduct } = useMarketplace();
  const toast = useToast();
  const navigate = useNavigate();

  const handlePublish = (values) => {
    const created = addProduct(values);
    toast.success('Listing published to the campus marketplace!');
    navigate(`/products/${created.id}`);
  };

  return (
    <div className="container-app py-8 sm:py-12">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
          Create Listing
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-ink">
          Sell an item on campus
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Fill in the details below — your item will appear immediately in the marketplace.
        </p>
      </div>

      <ListingForm
        onSubmit={handlePublish}
        submitLabel="Publish Listing"
        onCancel={() => navigate(-1)}
        sellerName={user?.name || 'You'}
      />
    </div>
  );
}
