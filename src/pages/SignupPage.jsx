import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, GraduationCap, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateSignup } from '../utils/validators';
import AuthShell from '../components/auth/AuthShell';
import { Button, Input, Select } from '../components/ui';

const YEAR_OPTIONS = [
  { value: 'Freshman', label: 'Freshman' },
  { value: 'Sophomore', label: 'Sophomore' },
  { value: 'Junior', label: 'Junior' },
  { value: 'Senior', label: 'Senior' },
  { value: 'Grad Student', label: 'Graduate Student' },
  { value: 'Faculty / Staff', label: 'Faculty / Staff' },
];

export default function SignupPage() {
  const { signup } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: '',
    email: '',
    campusYear: '',
    department: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (formError) setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateSignup(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const result = signup(values);
    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    toast.success(`Welcome to ReSell, ${result.user.name.split(' ')[0]}! (Demo account created)`);
    navigate('/dashboard', { replace: true });
  };

  return (
    <AuthShell
      title="Create your student account"
      subtitle="Join your campus marketplace in seconds to start listing and saving favorites."
      footer={
        <p className="text-ink-secondary">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-800 hover:underline">
            Log in
          </Link>
        </p>
      }
    >
      {formError && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Full Name"
          placeholder="e.g., Jordan Rivera"
          leftIcon={User}
          value={values.name}
          onChange={handleChange('name')}
          error={errors.name}
          autoComplete="name"
          required
        />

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

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Year on Campus"
            placeholder="Select year"
            options={YEAR_OPTIONS}
            value={values.campusYear}
            onChange={handleChange('campusYear')}
            error={errors.campusYear}
            required
          />

          <Input
            label="Major / Department"
            placeholder="e.g., Biology"
            leftIcon={GraduationCap}
            value={values.department}
            onChange={handleChange('department')}
            error={errors.department}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Min. 6 characters"
            leftIcon={Lock}
            value={values.password}
            onChange={handleChange('password')}
            error={errors.password}
            autoComplete="new-password"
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

          <Input
            label="Confirm Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Re-enter password"
            leftIcon={Lock}
            value={values.confirmPassword}
            onChange={handleChange('confirmPassword')}
            error={errors.confirmPassword}
            autoComplete="new-password"
            required
          />
        </div>

        <p className="text-xs text-ink-muted">
          By creating a demo account, you acknowledge that data is stored strictly in your browser&apos;s
          LocalStorage for Stage 1 testing. Never enter a real password you use elsewhere.
        </p>

        <Button type="submit" fullWidth size="lg">
          Create Demo Account
        </Button>
      </form>
    </AuthShell>
  );
}
