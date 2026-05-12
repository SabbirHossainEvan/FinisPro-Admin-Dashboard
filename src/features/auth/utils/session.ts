const AUTH_SESSION_KEY = 'finispro-authenticated';

export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return window.sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
}

export function signInSession(): void {
  if (typeof window === 'undefined') return;
  window.sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
}

export function signOutSession(): void {
  if (typeof window === 'undefined') return;
  window.sessionStorage.removeItem(AUTH_SESSION_KEY);
}
