import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { AuthShell } from '../components/AuthShell';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { ROUTES } from '@/config/routes';
import { useAppDispatch } from '@/store/hooks';
import { signIn } from '@/store/slices/authSlice';

export function SignInPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: '',
    password: '',
    remember: true
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(signIn({ email: form.email }));
    navigate(ROUTES.HOME);
  };

  return (
    <AuthShell
      title="Sign in"
      description="Use your admin credentials to access the FinisPro dashboard."
      seoTitle="Sign In"
      footer={
        <p className="text-sm text-gray-600">
          New here?{' '}
          <Link to={ROUTES.SIGN_UP} className="font-semibold text-[#1D4F6D] hover:text-[#163a50]">
            Create an account
          </Link>
        </p>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700" htmlFor="email">
            Work email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="admin@finispro.com"
            startIcon={<Mail className="h-4 w-4" />}
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            required
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700" htmlFor="password">
              Password
            </label>
            <Link to={ROUTES.FORGOT_PASSWORD} className="text-sm font-medium text-[#1D4F6D] hover:text-[#163a50]">
              Forgot password?
            </Link>
          </div>
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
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

        <label className="flex items-center gap-3 text-sm text-gray-600">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-[#1D4F6D] focus:ring-[#1D4F6D]"
            checked={form.remember}
            onChange={(event) => setForm((current) => ({ ...current, remember: event.target.checked }))}
          />
          Keep me signed in on this device
        </label>

        <Button type="submit" className="h-11 w-full bg-[#1D4F6D] text-white hover:bg-[#163a50]">
          Sign in
        </Button>
      </form>
    </AuthShell>
  );
}
