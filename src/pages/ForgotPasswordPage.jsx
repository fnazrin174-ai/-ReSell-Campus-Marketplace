import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { isValidEmail } from '../utils/validators';
import AuthShell from '../components/auth/AuthShell';
import { Button, Input } from '../components/ui';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your campus email and we'll preview the password recovery flow."
      footer={
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 font-semibold text-brand-800 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Log In
        </Link>
      }
    >
      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="font-display text-lg font-bold text-ink">Demo reset link simulated</h2>
          <p className="text-sm text-ink-secondary">
            In production (Stage 2), a password reset link would be emailed to{' '}
            <strong className="text-ink">{email}</strong>. No email was sent during this frontend-only
            demonstration.
          </p>
          <div className="pt-2">
            <Link to="/login">
              <Button variant="primary" size="md">
                Return to Log In
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            label="Campus Email"
            type="email"
            placeholder="you@campus.edu"
            leftIcon={Mail}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            error={error}
            required
          />
          <Button type="submit" fullWidth size="lg">
            Send Demo Reset Link
          </Button>
        </form>
      )}
    </AuthShell>
  );
}
