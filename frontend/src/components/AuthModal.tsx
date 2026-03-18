import { useState, useRef, useEffect } from 'react';
import { validateOtp } from '../services/authService';

interface AuthModalProps {
  onSuccess: (mobile: string) => void;
  onClose: () => void;
}

export function AuthModal({ onSuccess, onClose }: AuthModalProps) {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [step]);

  function handleMobileSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = mobile.replace(/\D/g, '');
    if (cleaned.length < 7) {
      setError('Please enter a valid mobile number.');
      return;
    }
    setError('');
    setStep('otp');
  }

  function handleOtpSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validateOtp(otp)) {
      onSuccess(mobile);
    } else {
      setError('Incorrect OTP. Try 000 000 for the demo.');
    }
  }

  function handleOtpChange(val: string) {
    const digits = val.replace(/\D/g, '').slice(0, 6);
    const formatted = digits.length > 3
      ? `${digits.slice(0, 3)} ${digits.slice(3)}`
      : digits;
    setOtp(formatted);
    setError('');
  }

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <div className="modal-card auth-modal-card" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="auth-title" className="modal-title">Sign in to save favourites</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">
          {step === 'mobile' ? (
            <form onSubmit={handleMobileSubmit} className="auth-form">
              <p className="auth-hint">Enter your mobile number to continue.</p>
              <label className="auth-label" htmlFor="mobile-input">Mobile number</label>
              <input
                id="mobile-input"
                ref={inputRef}
                className="auth-input"
                type="tel"
                placeholder="+44 7700 000000"
                value={mobile}
                onChange={e => { setMobile(e.target.value); setError(''); }}
                autoComplete="tel"
              />
              {error && <p className="auth-error">{error}</p>}
              <button type="submit" className="auth-submit">Send OTP</button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="auth-form">
              <p className="auth-hint">Enter the 6-digit OTP sent to <strong>{mobile}</strong>.</p>
              <p className="auth-demo-hint">Demo OTP: <code>000 000</code></p>
              <label className="auth-label" htmlFor="otp-input">One-time passcode</label>
              <input
                id="otp-input"
                ref={inputRef}
                className="auth-input auth-input--otp"
                type="text"
                inputMode="numeric"
                placeholder="000 000"
                value={otp}
                onChange={e => handleOtpChange(e.target.value)}
                autoComplete="one-time-code"
              />
              {error && <p className="auth-error">{error}</p>}
              <button type="submit" className="auth-submit">Verify</button>
              <button type="button" className="auth-back" onClick={() => { setStep('mobile'); setError(''); }}>
                ← Change number
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
