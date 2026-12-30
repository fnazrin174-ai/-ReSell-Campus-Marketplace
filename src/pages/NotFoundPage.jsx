import { Link } from 'react-router-dom';
import { Compass, Home, Search } from 'lucide-react';
import { Button } from '../components/ui';

export default function NotFoundPage() {
  return (
    <div className="container-app flex min-h-[65vh] flex-col items-center justify-center py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-800">
        <Compass className="h-8 w-8" />
      </div>
      <p className="font-display text-6xl font-extrabold text-brand-800">404</p>
      <h1 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Looks like this page wandered off campus
      </h1>
      <p className="mt-2 max-w-md text-sm text-ink-secondary sm:text-base">
        The link you followed may be broken or the listing might have moved. Let&apos;s get you back
        to finding great campus deals.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/">
          <Button size="lg" leftIcon={Home}>
            Back to Home
          </Button>
        </Link>
        <Link to="/explore">
          <Button size="lg" variant="outline" leftIcon={Search}>
            Explore Listings
          </Button>
        </Link>
      </div>
    </div>
  );
}
