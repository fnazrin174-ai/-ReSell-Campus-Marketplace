import { Camera, MessageSquare, Handshake } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Snap & list in seconds',
    description:
      'Upload clear photos, pick a fair student price, and choose your preferred campus meetup spot.',
    icon: Camera,
  },
  {
    number: '02',
    title: 'Connect with classmates',
    description:
      'Interested buyers save your item to their wishlist and reach out to agree on a time between classes.',
    icon: MessageSquare,
  },
  {
    number: '03',
    title: 'Meet safely on campus',
    description:
      'Exchange at well-lit hubs like the Library Steps or Student Union. Zero shipping, zero marketplace fees.',
    icon: Handshake,
  },
];

export default function HowItWorks() {
  return (
    <section className="section-padding border-t border-border bg-subtle/40">
      <div className="container-app">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            How It Works
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
            From dorm closet to classmate in three simple steps
          </h2>
          <p className="mt-2.5 text-sm text-ink-secondary sm:text-base">
            Designed around student schedules and safe, walkable campus handoffs.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-border bg-surface p-6 shadow-card"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-800 text-white shadow-sm">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="font-display text-3xl font-extrabold text-border-strong">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
