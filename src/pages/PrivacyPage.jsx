import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { DemoBanner } from '../components/ui';

const SECTIONS = [
  {
    title: '1. Stage 1 Local Storage Notice',
    body: 'This frontend demonstration stores all demo accounts, product listings, wishlist selections, and contact form messages strictly inside your browser’s localStorage. No personal information is transmitted to a remote server during Stage 1.',
  },
  {
    title: '2. Demo Authentication Safety',
    body: 'The sign-up and login screens in Stage 1 are simulated for UI and workflow review only. They do not provide production-grade encryption or security. Please use fictional credentials and never enter passwords you use on real accounts.',
  },
  {
    title: '3. Information Collected in Production (Stage 2)',
    body: 'When the backend is approved and launched in Stage 2, ReSell will collect only the information needed to operate the marketplace: campus email verification, public display name, major/year, uploaded listing photos, and saved wishlist items.',
  },
  {
    title: '4. Your Control Over Data',
    body: 'During Stage 1, you can clear all local demo data at any time by clearing your browser site storage for this domain or restoring sample listings from the Seller Dashboard.',
  },
  {
    title: '5. Contact About Privacy',
    body: 'Questions regarding privacy practices can be sent through our Contact page or emailed to support@resellcampus.example.',
  },
];

export default function PrivacyPage() {
  return (
    <div className="container-app py-10 sm:py-14 max-w-3xl">
      <div className="mb-6 space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-800">
          <Shield className="h-3.5 w-3.5" />
          Legal
        </span>
        <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-sm text-ink-muted">Last updated: December 30, 2026 · Stage 1 Draft</p>
      </div>

      <DemoBanner compact className="mb-8" />

      <div className="space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-card">
        {SECTIONS.map((sec) => (
          <section key={sec.title} className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">{sec.title}</h2>
            <p className="text-sm leading-relaxed text-ink-secondary">{sec.body}</p>
          </section>
        ))}

        <div className="border-t border-border pt-5 text-xs text-ink-muted">
          See also our{' '}
          <Link to="/terms" className="font-semibold text-brand-800 hover:underline">
            Terms &amp; Conditions
          </Link>
          .
        </div>
      </div>
    </div>
  );
}
