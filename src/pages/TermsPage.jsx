import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { DemoBanner } from '../components/ui';

const SECTIONS = [
  {
    title: '1. Marketplace Scope',
    body: 'ReSell — Campus Marketplace provides a peer-to-peer platform intended for students to buy and sell textbooks, electronics, dorm furniture, bikes, and campus essentials. Stage 1 is a frontend-only preview featuring sample listings.',
  },
  {
    title: '2. Honest Listings & Allowed Items',
    body: 'Sellers must represent item condition accurately, post genuine photos, and list only legal, campus-appropriate items. Prohibited goods (weapons, controlled substances, stolen property, or counterfeit items) are strictly forbidden.',
  },
  {
    title: '3. Safe In-Person Transactions',
    body: 'ReSell does not process payments or handle shipping during Stage 1. Buyers and sellers are encouraged to inspect items carefully and exchange them in daylight at well-populated campus hubs.',
  },
  {
    title: '4. Demo Account Disclaimer',
    body: 'Accounts created during Stage 1 reside exclusively in browser localStorage and are not verified identities or production-secure logins. Do not reuse real passwords.',
  },
  {
    title: '5. Updates to These Terms',
    body: 'These terms will be updated with full service, dispute, and data-handling policies when Stage 2 backend services go live.',
  },
];

export default function TermsPage() {
  return (
    <div className="container-app py-10 sm:py-14 max-w-3xl">
      <div className="mb-6 space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-800">
          <FileText className="h-3.5 w-3.5" />
          Legal
        </span>
        <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Terms &amp; Conditions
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
          Questions? Visit our{' '}
          <Link to="/contact" className="font-semibold text-brand-800 hover:underline">
            Contact page
          </Link>{' '}
          or read our{' '}
          <Link to="/privacy" className="font-semibold text-brand-800 hover:underline">
            Privacy Policy
          </Link>
          .
        </div>
      </div>
    </div>
  );
}
