import { createReducer, on } from '@ngrx/store';
import { login, logout } from './auth.actions';

export interface AuthState {
  email: string | null;
}

const initialState: AuthState = {
  email: null
};

export const authReducer = createReducer(
  initialState,
  on(login, (_, { email }) => ({ email })),
  on(logout, () => initialState)
);
