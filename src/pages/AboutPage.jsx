import { Link } from 'react-router-dom';
import {
  Leaf,
  ShieldCheck,
  Users,
  Wallet,
  ArrowRight,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { CAMPUS_LOCATIONS } from '../config/constants';
import { Button } from '../components/ui';

const VALUES = [
  {
    icon: Wallet,
    title: 'Student-Friendly Savings',
    description:
      'Textbooks, laptops, and dorm furniture lose most of their retail cost after one semester. Buy directly from classmates for 40–70% less.',
  },
  {
    icon: ShieldCheck,
    title: 'Safer Local Handoffs',
    description:
      'Every listing suggests a familiar, well-lit campus meetup spot — no shipping scams, strangers at your apartment, or surprise fees.',
  },
  {
    icon: Leaf,
    title: 'Circular Campus Living',
    description:
      'Move-out week generates tons of preventable waste. ReSell gives great desks, kettles, bikes, and gear a second life across campus.',
  },
  {
    icon: Users,
    title: 'Built for Community',
    description:
      'Simple listings, fast browsing, and honest condition tags designed around real student schedules and budgets.',
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-b from-brand-50/70 to-canvas py-16 sm:py-20">
        <div className="container-app max-w-4xl text-center space-y-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white px-3.5 py-1 text-xs font-bold text-brand-800 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-brand-600" />
            About ReSell
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Making campus essentials affordable, sustainable, and local.
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            ReSell started with a simple dorm-room frustration: buying brand-new textbooks and
            furniture every September, then scrambling to get rid of them every May. We built a
            clean, trustworthy home for student-to-student resale right on campus.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-app">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-border bg-surface p-6 shadow-card"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-base font-bold text-ink">{val.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Campus Meetup Hubs */}
      <section className="section-padding border-y border-border bg-subtle/40">
        <div className="container-app max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
                Safe Exchange Zones
              </p>
              <h2 className="font-display text-3xl font-extrabold text-ink">
                Suggested campus meetup hubs
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Whether you&apos;re handing off a graphing calculator between lectures or picking up
                a commuter bike on the weekend, choose one of these busy, well-lit landmarks.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CAMPUS_LOCATIONS.map((spot) => (
                <div
                  key={spot}
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-ink shadow-sm"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-brand-700" />
                  <span>{spot}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-app max-w-3xl text-center space-y-5">
          <h2 className="font-display text-3xl font-extrabold text-ink">
            Ready to buy or list your first item?
          </h2>
          <p className="text-sm text-ink-secondary sm:text-base">
            This is Stage 1 of ReSell (frontend demonstration). All listings and demo accounts are
            stored safely in your browser&apos;s LocalStorage while the backend is prepared in Stage 2.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link to="/explore">
              <Button size="lg" rightIcon={ArrowRight}>
                Explore Marketplace
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
