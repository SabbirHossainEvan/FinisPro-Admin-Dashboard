import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { AuthShell } from '../components/AuthShell';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { ROUTES } from '@/config/routes';

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(ROUTES.OTP_VERIFICATION, {
      state: { email, source: 'password-reset' }
    });
  };

  return (
    <AuthShell
      title="Forgot password"
      description="Enter your account email and we will send a verification code."
      seoTitle="Forgot Password"
      footer={
        <p className="text-sm text-gray-600">
          Remembered it?{' '}
          <Link to={ROUTES.SIGN_IN} className="font-semibold text-[#1D4F6D] hover:text-[#163a50]">
            Back to sign in
          </Link>
        </p>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700" htmlFor="forgot-email">
            Account email
          </label>
          <Input
            id="forgot-email"
            type="email"
            placeholder="admin@finispro.com"
            startIcon={<Mail className="h-4 w-4" />}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <Button type="submit" className="h-11 w-full bg-[#1D4F6D] text-white hover:bg-[#163a50]">
          Send OTP
        </Button>
      </form>
    </AuthShell>
  );
}
