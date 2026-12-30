import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  Plus,
  Menu,
  X,
  ShoppingBag,
  LayoutDashboard,
  User,
  LogOut,
  ChevronDown,
  Compass,
  Info,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useToast } from '../../context/ToastContext';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { wishlistIds } = useMarketplace();
  const toast = useToast();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore');
    setMobileOpen(false);
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setMobileOpen(false);
    toast.info('You have been signed out of demo mode.');
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors px-3 py-2 rounded-lg ${
      isActive
        ? 'text-brand-800 bg-brand-50'
        : 'text-ink-secondary hover:text-ink hover:bg-subtle'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/95 backdrop-blur-md">
      <div className="container-app">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 focus-ring rounded-xl pr-1"
            onClick={() => setMobileOpen(false)}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-800 text-white shadow-sm">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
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

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md lg:max-w-lg">
            <div className="relative w-full">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search textbooks, laptops, bikes, desks..."
                aria-label="Search marketplace"
                className="h-10 w-full rounded-full border border-border-strong bg-surface pl-10 pr-4 text-sm text-ink placeholder:text-ink-subtle transition-all focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </form>

          {/* Desktop Nav Links & Actions */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Primary navigation">
            <NavLink to="/explore" className={navLinkClass}>
              Explore
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl text-ink-secondary hover:bg-subtle hover:text-ink transition-colors focus-ring"
            >
              <Heart className="h-5 w-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-700 px-1 text-[10px] font-bold text-white ring-2 ring-canvas">
                  {wishlistIds.length > 9 ? '9+' : wishlistIds.length}
                </span>
              )}
            </Link>

            <Link to="/sell" className="ml-1">
              <Button size="sm" leftIcon={Plus}>
                Sell Item
              </Button>
            </Link>

            {isAuthenticated ? (
              <div className="relative ml-1" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-full border border-border bg-surface py-1 pl-1 pr-2.5 text-sm font-medium text-ink transition-colors hover:border-border-strong hover:bg-subtle focus-ring"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                >
                  <Avatar name={user.name} size="sm" />
                  <span className="hidden lg:inline max-w-[110px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="h-4 w-4 text-ink-muted" />
                </button>

                {userMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-60 rounded-2xl border border-border bg-surface p-2 shadow-card-hover animate-fade-in"
                  >
                    <div className="border-b border-border px-3 py-2.5 mb-1">
                      <p className="text-sm font-bold text-ink truncate">{user.name}</p>
                      <p className="text-xs text-ink-muted truncate">{user.email}</p>
                    </div>
                    <Link
                      to="/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink-secondary hover:bg-subtle hover:text-ink"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Link>
                    <Link
                      to="/wishlist"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-ink-secondary hover:bg-subtle hover:text-ink"
                    >
                      <span className="flex items-center gap-2.5">
                        <Heart className="h-4 w-4" />
                        Saved Wishlist
                      </span>
                      <span className="rounded-full bg-subtle px-2 py-0.5 text-xs font-semibold text-ink">
                        {wishlistIds.length}
                      </span>
                    </Link>
                    <Link
                      to="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink-secondary hover:bg-subtle hover:text-ink"
                    >
                      <User className="h-4 w-4" />
                      Profile Settings
                    </Link>
                    <div className="my-1 border-t border-border" />
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-red-700 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="ml-1 flex items-center gap-1.5">
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Log In
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button variant="outline" size="sm">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1 md:hidden">
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl text-ink-secondary hover:bg-subtle"
            >
              <Heart className="h-5 w-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-700 px-1 text-[10px] font-bold text-white">
                  {wishlistIds.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-ink hover:bg-subtle focus-ring"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border bg-surface md:hidden animate-fade-in">
          <div className="container-app py-4 space-y-4">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search campus items..."
                  className="h-11 w-full rounded-xl border border-border-strong bg-canvas pl-10 pr-4 text-sm text-ink focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>
            </form>

            <div className="space-y-1">
              <Link
                to="/explore"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
              >
                <Compass className="h-4 w-4 text-brand-700" />
                Explore Marketplace
              </Link>
              <Link
                to="/sell"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
              >
                <Plus className="h-4 w-4 text-brand-700" />
                Sell an Item
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
              >
                <span className="flex items-center gap-3">
                  <Heart className="h-4 w-4 text-brand-700" />
                  Wishlist
                </span>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-800">
                  {wishlistIds.length}
                </span>
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
              >
                <Info className="h-4 w-4 text-brand-700" />
                About ReSell
              </Link>
            </div>

            <div className="border-t border-border pt-4">
              {isAuthenticated ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3 px-2 pb-2">
                    <Avatar name={user.name} size="md" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-ink truncate">{user.name}</p>
                      <p className="text-xs text-ink-muted truncate">{user.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
                      <Button variant="secondary" fullWidth size="sm" leftIcon={LayoutDashboard}>
                        Dashboard
                      </Button>
                    </Link>
                    <Link to="/profile" onClick={() => setMobileOpen(false)}>
                      <Button variant="outline" fullWidth size="sm" leftIcon={User}>
                        Profile
                      </Button>
                    </Link>
                  </div>
                  <Button
                    variant="danger-outline"
                    fullWidth
                    size="sm"
                    leftIcon={LogOut}
                    onClick={handleLogout}
                  >
                    Log Out
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <Link to="/login" onClick={() => setMobileOpen(false)}>
                    <Button variant="outline" fullWidth>
                      Log In
                    </Button>
                  </Link>
                  <Link to="/signup" onClick={() => setMobileOpen(false)}>
                    <Button fullWidth>Sign Up</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
