import { create } from 'zustand'

type AdminUser = {
  id: string
  name: string
  email: string
  role: string
}

type AuthState = {
  admin: AdminUser | null
  token: string | null
  isAuthenticated: boolean
  login: (admin: AdminUser, token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  admin: null,
  token: null,
  isAuthenticated: false,
  login: (admin, token) => set({ admin, token, isAuthenticated: true }),
  logout: () => set({ admin: null, token: null, isAuthenticated: false }),
}))
