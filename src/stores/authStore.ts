import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Role } from '../types/domain';

interface UserSession {
  name: string;
  email: string;
  role: Role;
}

interface AuthState {
  user: UserSession | null;
  login: (email: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: { name: 'Admin User', email: 'admin@example.com', role: 'Super Admin' },
      login: (email) => set({ user: { name: 'Admin User', email, role: 'Super Admin' } }),
      logout: () => set({ user: null }),
    }),
    { name: 'admin-process-auth' },
  ),
);
