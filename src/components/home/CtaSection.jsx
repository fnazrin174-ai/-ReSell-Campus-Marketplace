import { Link } from 'react-router-dom';
import { ArrowRight, PlusCircle } from 'lucide-react';
import Button from '../ui/Button';

export default function CtaSection() {
  return (
    <section className="section-padding">
      <div className="container-app">
        <div className="relative overflow-hidden rounded-3xl bg-brand-800 px-6 py-12 text-center text-white shadow-card sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-600/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-brand-100 backdrop-blur-sm">
              End-of-semester cleanout?
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              List your unused campus gear in under two minutes
            </h2>
            <p className="mt-3 text-base text-brand-100/90">
              Textbooks collecting dust, spare monitors, bikes, or dorm furniture — another student
              needs it right now.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/sell">
                <Button
                  variant="accent"
                  size="lg"
                  leftIcon={PlusCircle}
                  className="w-full sm:w-auto"
                >
                  Create a Free Listing
                </Button>
              </Link>
              <Link to="/explore">
                <Button
                  variant="outline"
                  size="lg"
                  rightIcon={ArrowRight}
                  className="w-full sm:w-auto border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50"
                >
                  Browse Listings
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
