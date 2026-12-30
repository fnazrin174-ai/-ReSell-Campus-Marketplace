import { useState } from 'react';
import { Mail, MapPin, Clock, CheckCircle2, Send } from 'lucide-react';
import { STORAGE_KEYS } from '../config/constants';
import { generateId } from '../utils/formatters';
import { readStorage, writeStorage } from '../utils/storage';
import { validateContactForm } from '../utils/validators';
import { useToast } from '../context/ToastContext';
import { Button, DemoBanner, Input, Textarea } from '../components/ui';

export default function ContactPage() {
  const toast = useToast();
  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const existing = readStorage(STORAGE_KEYS.MESSAGES, []);
    writeStorage(STORAGE_KEYS.MESSAGES, [
      { id: generateId('msg'), ...values, createdAt: new Date().toISOString() },
      ...existing,
    ]);

    setSubmitted(true);
    toast.success('Message saved in demo mode!');
  };

  return (
    <div className="container-app py-10 sm:py-14 max-w-5xl">
      <div className="mb-8 text-center max-w-2xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
          Support &amp; Feedback
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Contact ReSell
        </h1>
        <p className="mt-2 text-sm text-ink-secondary sm:text-base">
          Questions about campus meetups, listing guidelines, or feature ideas? We&apos;d love to
          hear from you.
        </p>
      </div>

      <DemoBanner compact className="mb-8" />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Info Cards */}
        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-card space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-ink">Email Support</h2>
                <p className="mt-0.5 text-sm text-ink-secondary">support@resellcampus.example</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-ink">Campus Help Desk</h2>
                <p className="mt-0.5 text-sm text-ink-secondary">
                  Student Union Atrium, Desk 2B
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-ink">Typical Response Time</h2>
                <p className="mt-0.5 text-sm text-ink-secondary">Mon–Fri, within 24 hours</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-subtle/50 p-6 space-y-3">
            <h2 className="font-display text-base font-bold text-ink">Quick FAQ</h2>
            <div>
              <p className="text-xs font-bold text-ink">Is ReSell free for students?</p>
              <p className="mt-0.5 text-xs text-ink-secondary">
                Yes — listing items and browsing have zero fees.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink">Are messages real right now?</p>
              <p className="mt-0.5 text-xs text-ink-secondary">
                In Stage 1 (frontend demo), form submissions are stored locally in your browser.
                Real backend delivery will be wired in Stage 2.
              </p>
            </div>
          </div>
        </aside>

        {/* Form */}
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-card lg:col-span-7">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="font-display text-2xl font-bold text-ink">Thanks for reaching out!</h2>
              <p className="mx-auto max-w-md text-sm text-ink-secondary">
                Your message from <strong className="text-ink">{values.email}</strong> has been saved
                locally for this frontend demo. In Stage 2, it will be delivered to our backend inbox.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setValues({ name: '', email: '', subject: '', message: '' });
                  setSubmitted(false);
                }}
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <h2 className="font-display text-lg font-bold text-ink">Send us a message</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Your Name"
                  placeholder="Alex Morgan"
                  value={values.name}
                  onChange={handleChange('name')}
                  error={errors.name}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="alex@campus.edu"
                  value={values.email}
                  onChange={handleChange('email')}
                  error={errors.email}
                  required
                />
              </div>
              <Input
                label="Subject"
                placeholder="e.g., Question about campus pickup guidelines"
                value={values.subject}
                onChange={handleChange('subject')}
                error={errors.subject}
                required
              />
              <Textarea
                label="Message"
                rows={5}
                maxLength={1000}
                showCount
                placeholder="How can we help?"
                value={values.message}
                onChange={handleChange('message')}
                error={errors.message}
                required
              />
              <Button type="submit" size="lg" leftIcon={Send} fullWidth>
                Send Demo Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
