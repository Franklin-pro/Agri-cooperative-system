import { create } from "zustand";
import { login } from "../api/services";
import { User, UserRole } from "../types/models";

interface AuthState {
  user: User | null;
  loading: boolean;
  signIn: (name: string, role: UserRole) => Promise<void>;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  signIn: async (name, role) => {
    set({ loading: true });
    const result = await login(role, name);
    set({
      user: {
        id: crypto.randomUUID(),
        name: result.name,
        role,
        token: result.token,
      },
      loading: false,
    });
  },
  signOut: () => set({ user: null }),
}));
