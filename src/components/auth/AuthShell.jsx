import { Link } from 'react-router-dom';
import { ShoppingBag, ShieldCheck, Zap, Leaf } from 'lucide-react';
import DemoBanner from '../ui/DemoBanner';

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="container-app py-10 sm:py-14">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface shadow-card lg:grid-cols-12">
        {/* Left Editorial Panel */}
        <div className="relative hidden flex-col justify-between bg-brand-800 p-10 text-white lg:col-span-5 lg:flex">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-brand-600/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-60 w-60 rounded-full bg-accent-500/20 blur-3xl"
          />

          <div className="relative">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                <ShoppingBag className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-xl font-extrabold tracking-tight">
                Re<span className="text-brand-200">Sell</span>
              </span>
            </Link>

            <h2 className="mt-8 font-display text-2xl font-extrabold leading-snug">
              Your campus community, buying &amp; selling smarter.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-100/90">
              List last semester&apos;s textbooks, upgrade your desk setup, or pick up a commuter
              bike from verified classmates nearby.
            </p>
          </div>

          <div className="relative space-y-4 pt-8 border-t border-white/15 text-sm">
            <div className="flex items-center gap-3">
              <Zap className="h-4 w-4 text-accent-200 shrink-0" />
              <span className="text-brand-50">Post a listing in under 2 minutes</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-4 w-4 text-brand-200 shrink-0" />
              <span className="text-brand-50">Meet at safe, well-lit campus hubs</span>
            </div>
            <div className="flex items-center gap-3">
              <Leaf className="h-4 w-4 text-brand-200 shrink-0" />
              <span className="text-brand-50">Zero shipping &amp; zero selling fees</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-6 sm:p-10 lg:col-span-7">
          <DemoBanner compact className="mb-6" />

          <div className="mb-6">
            <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">{title}</h1>
            {subtitle && <p className="mt-1.5 text-sm text-ink-secondary">{subtitle}</p>}
          </div>

          {children}

          {footer && <div className="mt-6 border-t border-border pt-5 text-center text-sm">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
