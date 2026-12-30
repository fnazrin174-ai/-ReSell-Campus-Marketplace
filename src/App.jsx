import { Route, Routes } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { MarketplaceProvider } from './context/MarketplaceContext';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/layout/ScrollToTop';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import ProductDetailsPage from './pages/ProductDetailsPage';

function ComingSoon({ title }) {
  return (
    <div className="container-app py-20 text-center">
      <h1 className="font-display text-3xl font-bold text-ink">{title}</h1>
      <p className="mt-2 text-ink-secondary">Coming in the next frontend development part.</p>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <MarketplaceProvider>
          <ScrollToTop />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/products/:id" element={<ProductDetailsPage />} />
              <Route path="/login" element={<ComingSoon title="Log In" />} />
              <Route path="/signup" element={<ComingSoon title="Sign Up" />} />
              <Route path="/forgot-password" element={<ComingSoon title="Forgot Password" />} />
              <Route path="/sell" element={<ComingSoon title="Sell Item" />} />
              <Route path="/edit/:id" element={<ComingSoon title="Edit Listing" />} />
              <Route path="/dashboard" element={<ComingSoon title="Dashboard" />} />
              <Route path="/wishlist" element={<ComingSoon title="Wishlist" />} />
              <Route path="/profile" element={<ComingSoon title="Profile" />} />
              <Route path="/about" element={<ComingSoon title="About ReSell" />} />
              <Route path="/contact" element={<ComingSoon title="Contact" />} />
              <Route path="/privacy" element={<ComingSoon title="Privacy Policy" />} />
              <Route path="/terms" element={<ComingSoon title="Terms & Conditions" />} />
              <Route path="*" element={<ComingSoon title="404 — Page Not Found" />} />
            </Route>
          </Routes>
        </MarketplaceProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
