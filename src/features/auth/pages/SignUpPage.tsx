import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, Eye, EyeOff, LockKeyhole, Mail, User } from 'lucide-react';
import { AuthShell } from '../components/AuthShell';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { ROUTES } from '@/config/routes';

export function SignUpPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    password: ''
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(ROUTES.OTP_VERIFICATION, {
      state: { email: form.email, source: 'signup' }
    });
  };

  return (
    <AuthShell
      title="Create account"
      description="Set up a new admin workspace and continue with email verification."
      seoTitle="Sign Up"
      footer={
        <p className="text-sm text-gray-600">
          Already have access?{' '}
          <Link to={ROUTES.SIGN_IN} className="font-semibold text-[#1D4F6D] hover:text-[#163a50]">
            Sign in
          </Link>
        </p>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700" htmlFor="name">
            Full name
          </label>
          <Input
            id="name"
            type="text"
            placeholder="Sabbir Hossain Evan"
            startIcon={<User className="h-4 w-4" />}
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700" htmlFor="company">
            Company name
          </label>
          <Input
            id="company"
            type="text"
            placeholder="FinisPro Builders Ltd."
            startIcon={<Building2 className="h-4 w-4" />}
            value={form.company}
            onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700" htmlFor="signup-email">
            Work email
          </label>
          <Input
            id="signup-email"
            type="email"
            placeholder="admin@finispro.com"
            startIcon={<Mail className="h-4 w-4" />}
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700" htmlFor="signup-password">
            Password
          </label>
          <Input
            id="signup-password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a strong password"
            startIcon={<LockKeyhole className="h-4 w-4" />}
            endIcon={
              <button
                type="button"
                className="inline-flex items-center justify-center text-gray-400 transition hover:text-gray-600"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
            value={form.password}
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            required
          />
        </div>

        <Button type="submit" className="h-11 w-full bg-[#1D4F6D] text-white hover:bg-[#163a50]">
          Create account
        </Button>
      </form>
    </AuthShell>
  );
}
