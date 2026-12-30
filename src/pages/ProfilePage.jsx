import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  GraduationCap,
  MapPin,
  Phone,
  ShieldCheck,
  Calendar,
  LogOut,
  ArrowLeft,
  Star,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useMarketplace } from '../context/MarketplaceContext';
import { useToast } from '../context/ToastContext';
import { formatDate } from '../utils/formatters';
import {
  Avatar,
  Badge,
  Button,
  DemoBanner,
  Input,
  Select,
  Textarea,
} from '../components/ui';

const YEAR_OPTIONS = [
  { value: 'Freshman', label: 'Freshman' },
  { value: 'Sophomore', label: 'Sophomore' },
  { value: 'Junior', label: 'Junior' },
  { value: 'Senior', label: 'Senior' },
  { value: 'Grad Student', label: 'Graduate Student' },
  { value: 'Faculty / Staff', label: 'Faculty / Staff' },
];

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const { myListings } = useMarketplace();
  const toast = useToast();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: user?.name || '',
    campusYear: user?.campusYear || '',
    department: user?.department || '',
    dorm: user?.dorm || '',
    phone: user?.phone || '',
    bio: user?.bio || '',
  });
  const [error, setError] = useState('');

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!values.name.trim() || values.name.trim().length < 2) {
      setError('Display name must be at least 2 characters.');
      return;
    }
    const result = updateProfile(values);
    if (result.ok) {
      toast.success('Profile updated in demo storage!');
    }
  };

  const handleLogout = () => {
    logout();
    toast.info('Signed out of demo session.');
    navigate('/');
  };

  const soldCount = myListings.filter((i) => i.status === 'sold').length;

  return (
    <div className="container-app py-8 sm:py-12 max-w-4xl">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-800 hover:underline mb-4"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Dashboard
      </Link>

      <div className="mb-6">
        <h1 className="font-display text-3xl font-extrabold text-ink">Profile Settings</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Manage how other students see you on your campus listings.
        </p>
      </div>

      <DemoBanner compact className="mb-6" />

      <div className="grid gap-6 md:grid-cols-12">
        {/* Summary Card */}
        <aside className="md:col-span-4 space-y-4">
          <div className="rounded-2xl border border-border bg-surface p-6 text-center shadow-card">
            <Avatar name={values.name || user?.name} size="xl" className="mx-auto" />
            <h2 className="mt-4 font-display text-lg font-bold text-ink">
              {values.name || user?.name}
            </h2>
            <p className="text-xs text-ink-muted">{user?.email}</p>

            <div className="mt-3 flex justify-center">
              {user?.verified ? (
                <Badge variant="brand" size="sm">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Demo Verified Student
                </Badge>
              ) : (
                <Badge variant="neutral" size="sm">
                  Student Member (Demo)
                </Badge>
              )}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4 text-center">
              <div>
                <p className="font-display text-lg font-extrabold text-ink">
                  {myListings.length}
                </p>
                <p className="text-[11px] text-ink-muted">Listings</p>
              </div>
              <div>
                <p className="inline-flex items-center gap-1 font-display text-lg font-extrabold text-ink">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {Number(user?.rating || 5).toFixed(1)}
                </p>
                <p className="text-[11px] text-ink-muted">{soldCount} sold now</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-muted">
              <Calendar className="h-3.5 w-3.5" />
              Joined {formatDate(user?.joinedAt)}
            </div>
          </div>

          <Button
            variant="danger-outline"
            fullWidth
            leftIcon={LogOut}
            onClick={handleLogout}
          >
            Sign Out of Demo Account
          </Button>
        </aside>

        {/* Edit Form */}
        <form
          onSubmit={handleSubmit}
          className="md:col-span-8 rounded-2xl border border-border bg-surface p-6 shadow-card space-y-5"
        >
          <h2 className="font-display text-lg font-bold text-ink">Student Profile</h2>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <Input
            label="Display Name"
            leftIcon={User}
            value={values.name}
            onChange={handleChange('name')}
            required
          />

          <Input
            label="Campus Email"
            value={user?.email || ''}
            disabled
            hint="Email changes will be supported in Stage 2 with real authentication."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Year on Campus"
              options={YEAR_OPTIONS}
              value={values.campusYear}
              onChange={handleChange('campusYear')}
            />
            <Input
              label="Major / Department"
              leftIcon={GraduationCap}
              value={values.department}
              onChange={handleChange('department')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Residence Hall / Area"
              leftIcon={MapPin}
              placeholder="e.g., North Residence Hall"
              value={values.dorm}
              onChange={handleChange('dorm')}
            />
            <Input
              label="Phone (Optional)"
              leftIcon={Phone}
              placeholder="(555) 123-4567"
              value={values.phone}
              onChange={handleChange('phone')}
            />
          </div>

          <Textarea
            label="Short Bio"
            rows={4}
            maxLength={320}
            showCount
            placeholder="Share your preferred meetup hours or what you're selling..."
            value={values.bio}
            onChange={handleChange('bio')}
          />

          <div className="flex justify-end gap-2.5 pt-2">
            <Link to="/dashboard">
              <Button variant="ghost">Cancel</Button>
            </Link>
            <Button type="submit">Save Profile Changes</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
