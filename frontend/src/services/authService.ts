const STORAGE_KEY = 'weather_auth';
const MOCK_OTP = '000000';

interface AuthRecord {
  mobile: string;
  timestamp: number;
}

export function isAuthenticated(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw !== null && JSON.parse(raw)?.mobile != null;
  } catch {
    return false;
  }
}

export function getAuthMobile(): string | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return (JSON.parse(raw) as AuthRecord).mobile ?? null;
  } catch {
    return null;
  }
}

export function validateOtp(otp: string): boolean {
  return otp.replace(/\s/g, '') === MOCK_OTP;
}

export function saveAuth(mobile: string): void {
  const record: AuthRecord = { mobile, timestamp: Date.now() };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
}

export function clearAuth(): void {
  localStorage.removeItem(STORAGE_KEY);
}
