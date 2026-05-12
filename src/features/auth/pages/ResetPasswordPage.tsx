import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { AuthShell } from '../components/AuthShell';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { ROUTES } from '@/config/routes';

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [form, setForm] = useState({
    password: '',
    confirmPassword: ''
  });

  const email = (location.state as { email?: string } | null)?.email ?? 'admin@finispro.com';

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.password !== form.confirmPassword) return;
    navigate(ROUTES.SIGN_IN);
  };

  return (
    <AuthShell
      title="Reset password"
      description={`Create a new password for ${email}.`}
      seoTitle="Reset Password"
      footer={
        <p className="text-sm text-gray-600">
          Back to{' '}
          <Link to={ROUTES.SIGN_IN} className="font-semibold text-[#1D4F6D] hover:text-[#163a50]">
            sign in
          </Link>
        </p>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700" htmlFor="new-password">
            New password
          </label>
          <Input
            id="new-password"
            type={showNewPassword ? 'text' : 'password'}
            placeholder="Enter new password"
            startIcon={<LockKeyhole className="h-4 w-4" />}
            endIcon={
              <button
                type="button"
                className="inline-flex items-center justify-center text-gray-400 transition hover:text-gray-600"
                onClick={() => setShowNewPassword((current) => !current)}
                aria-label={showNewPassword ? 'Hide password' : 'Show password'}
              >
                {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
            value={form.password}
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700" htmlFor="confirm-password">
            Confirm password
          </label>
          <Input
            id="confirm-password"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Re-enter password"
            startIcon={<LockKeyhole className="h-4 w-4" />}
            endIcon={
              <button
                type="button"
                className="inline-flex items-center justify-center text-gray-400 transition hover:text-gray-600"
                onClick={() => setShowConfirmPassword((current) => !current)}
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
            value={form.confirmPassword}
            onChange={(event) => setForm((current) => ({ ...current, confirmPassword: event.target.value }))}
            required
          />
        </div>

        {form.confirmPassword && form.password !== form.confirmPassword ? (
          <p className="text-sm text-red-600">Passwords do not match.</p>
        ) : null}

        <Button
          type="submit"
          className="h-11 w-full bg-[#1D4F6D] text-white hover:bg-[#163a50]"
          disabled={!form.password || form.password !== form.confirmPassword}
        >
          Reset password
        </Button>
      </form>
    </AuthShell>
  );
}
