import { useState, useCallback } from 'react';
import { isAuthenticated, saveAuth, clearAuth, getAuthMobile } from '../services/authService';

export function useAuth() {
  const [authenticated, setAuthenticated] = useState(() => isAuthenticated());
  const [mobile, setMobile] = useState(() => getAuthMobile());

  const login = useCallback((mobileNumber: string) => {
    saveAuth(mobileNumber);
    setAuthenticated(true);
    setMobile(mobileNumber);
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setAuthenticated(false);
    setMobile(null);
  }, []);

  return { authenticated, mobile, login, logout };
}
