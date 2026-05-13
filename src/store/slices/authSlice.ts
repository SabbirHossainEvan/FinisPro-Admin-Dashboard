import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const AUTH_SESSION_KEY = 'finispro-authenticated';

function getStoredAuthState(): boolean {
  if (typeof window === 'undefined') return false;
  return window.sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
}

function persistAuthState(isAuthenticated: boolean): void {
  if (typeof window === 'undefined') return;

  if (isAuthenticated) {
    window.sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
  } else {
    window.sessionStorage.removeItem(AUTH_SESSION_KEY);
  }
}

export interface AuthState {
  isAuthenticated: boolean;
  userEmail: string | null;
}

const initialState: AuthState = {
  isAuthenticated: getStoredAuthState(),
  userEmail: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signIn: (state, action: PayloadAction<{ email: string }>) => {
      state.isAuthenticated = true;
      state.userEmail = action.payload.email;
      persistAuthState(true);
    },
    signOut: (state) => {
      state.isAuthenticated = false;
      state.userEmail = null;
      persistAuthState(false);
    }
  }
});

export const { signIn, signOut } = authSlice.actions;
export const authReducer = authSlice.reducer;
