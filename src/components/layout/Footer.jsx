import { Link } from 'react-router-dom';
import { ShoppingBag, ShieldCheck, MapPin, Mail } from 'lucide-react';
import { CATEGORIES } from '../../config/constants';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-app py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-800 text-white">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-extrabold tracking-tight text-ink">
                  Re<span className="text-brand-700">Sell</span>
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-ink-muted">
                  Campus Market
                </span>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
              The student-first marketplace for buying and selling textbooks, tech, bikes, and dorm
              essentials right on campus — saving money while keeping great gear out of landfills.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-700" />
                Campus meetup spots
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-brand-700" />
                Local &amp; zero shipping
              </span>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink">Categories</h3>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/explore?category=${cat.id}`}
                    className="text-sm text-ink-secondary transition-colors hover:text-brand-800"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink">Marketplace</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/explore" className="text-sm text-ink-secondary hover:text-brand-800">
                  Explore Listings
                </Link>
              </li>
              <li>
                <Link to="/sell" className="text-sm text-ink-secondary hover:text-brand-800">
                  Sell an Item
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-sm text-ink-secondary hover:text-brand-800">
                  Seller Dashboard
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="text-sm text-ink-secondary hover:text-brand-800">
                  Saved Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink">Info &amp; Support</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/about" className="text-sm text-ink-secondary hover:text-brand-800">
                  About ReSell
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-ink-secondary hover:text-brand-800">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-sm text-ink-secondary hover:text-brand-800">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-sm text-ink-secondary hover:text-brand-800">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
            <a
              href="mailto:support@resellcampus.example"
              className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-brand-800 hover:underline"
            >
              <Mail className="h-3.5 w-3.5" />
              support@resellcampus.example
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>© {year} ReSell — Campus Marketplace. Built for Stage 1 Frontend Demonstration.</p>
          <p>Sample data &amp; demo authentication stored locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
