import { useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/AuthShell';
import { Button } from '@/shared/components/ui/Button';
import { ROUTES } from '@/config/routes';

const OTP_LENGTH = 6;

export function OtpVerificationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [digits, setDigits] = useState(Array.from({ length: OTP_LENGTH }, () => ''));

  const source = (location.state as { source?: string; email?: string } | null)?.source ?? 'password-reset';
  const email = (location.state as { source?: string; email?: string } | null)?.email ?? 'admin@finispro.com';

  const nextRoute = source === 'signup' ? ROUTES.SIGN_IN : ROUTES.RESET_PASSWORD;
  const submitLabel = source === 'signup' ? 'Finish verification' : 'Verify code';

  const otpValue = useMemo(() => digits.join(''), [digits]);

  const updateDigit = (value: string, index: number) => {
    const nextValue = value.replace(/\D/g, '').slice(-1);
    const nextDigits = [...digits];
    nextDigits[index] = nextValue;
    setDigits(nextDigits);

    if (nextValue && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLDivElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    const nextDigits = Array.from({ length: OTP_LENGTH }, (_, index) => pasted[index] ?? '');
    setDigits(nextDigits);

    const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (otpValue.length !== OTP_LENGTH) return;
    navigate(nextRoute, { state: { email } });
  };

  return (
    <AuthShell
      title="OTP verification"
      description={`Enter the 6-digit code sent to ${email}.`}
      seoTitle="OTP Verification"
      footer={
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-gray-600">Didn’t get the code?</span>
          <button type="button" className="font-semibold text-[#1D4F6D] hover:text-[#163a50]">
            Resend OTP
          </button>
        </div>
      }
    >
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Verification code</label>
          <div className="grid grid-cols-6 gap-2.5" onPaste={handlePaste}>
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element;
                }}
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                value={digit}
                onChange={(event) => updateDigit(event.target.value, index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="h-12 w-full rounded-xl border border-gray-200 text-center text-lg font-semibold text-gray-900 outline-none transition focus:border-[#1D4F6D] focus:ring-2 focus:ring-[#1D4F6D]/15"
              />
            ))}
          </div>
        </div>

        <Button
          type="submit"
          className="h-11 w-full bg-[#1D4F6D] text-white hover:bg-[#163a50]"
          disabled={otpValue.length !== OTP_LENGTH}
        >
          {submitLabel}
        </Button>

        <p className="text-center text-sm text-gray-600">
          Wrong email?{' '}
          <Link
            to={source === 'signup' ? ROUTES.SIGN_UP : ROUTES.FORGOT_PASSWORD}
            className="font-semibold text-[#1D4F6D] hover:text-[#163a50]"
          >
            Go back
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
