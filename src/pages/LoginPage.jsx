import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Sparkles } from 'lucide-react';
import { DEMO_ACCOUNT } from '../config/constants';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateLogin } from '../utils/validators';
import AuthShell from '../components/auth/AuthShell';
import { Button, Input } from '../components/ui';

export default function LoginPage() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/dashboard';

  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (formError) setFormError('');
  };

  const handleFillDemo = () => {
    setValues({ email: DEMO_ACCOUNT.email, password: DEMO_ACCOUNT.password });
    setErrors({});
    setFormError('');
    toast.info('Demo credentials filled! Click Log In to continue.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateLogin(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const result = login(values);
    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    toast.success(`Welcome back, ${result.user.name.split(' ')[0]}! (Demo session)`);
    navigate(redirectTo, { replace: true });
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to manage your campus listings, wishlist, and student profile."
      footer={
        <p className="text-ink-secondary">
          New to ReSell?{' '}
          <Link to="/signup" className="font-semibold text-brand-800 hover:underline">
            Create a demo account
          </Link>
        </p>
      }
    >
      {/* Quick Demo Credentials Card */}
      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-brand-200 bg-brand-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-brand-900">
          <p className="font-bold flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-brand-700" />
            Try the seeded demo student
          </p>
          <p className="mt-1 font-mono text-[11px] text-brand-800">
            {DEMO_ACCOUNT.email} · {DEMO_ACCOUNT.password}
          </p>
        </div>
        <Button size="sm" variant="secondary" onClick={handleFillDemo} className="shrink-0">
          Auto-Fill Demo
        </Button>
      </div>

      {formError && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Campus Email"
          type="email"
          placeholder="you@campus.edu"
          leftIcon={Mail}
          value={values.email}
          onChange={handleChange('email')}
          error={errors.email}
          autoComplete="email"
          required
        />

        <div>
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            leftIcon={Lock}
            value={values.password}
            onChange={handleChange('password')}
            error={errors.password}
            autoComplete="current-password"
            required
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="rounded-lg p-1 text-ink-muted hover:text-ink"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
          <div className="mt-1.5 flex justify-end">
            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-brand-800 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <Button type="submit" fullWidth size="lg">
          Log In (Demo)
        </Button>
      </form>
    </AuthShell>
  );
}
