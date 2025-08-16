import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types/api'
import { authApi } from '@/api/auth'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  
  // Actions
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<void>
  logout: () => Promise<void>
  logoutAll: () => Promise<void>
  fetchUser: () => Promise<void>
  setUser: (user: User) => void
  setToken: (token: string) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        
        try {
          const response = await authApi.login({ email, password })
          const { user, token } = response.data
          
          set({ 
            user, 
            token, 
            isAuthenticated: true, 
            isLoading: false 
          })
          
          localStorage.setItem('auth_token', token)
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      register: async (name: string, email: string, password: string, passwordConfirmation: string) => {
        set({ isLoading: true })
        
        try {
          const response = await authApi.register({
            name,
            email,
            password,
            password_confirmation: passwordConfirmation,
          })
          const { user, token } = response.data
          
          set({ 
            user, 
            token, 
            isAuthenticated: true, 
            isLoading: false 
          })
          
          localStorage.setItem('auth_token', token)
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      logout: async () => {
        try {
          await authApi.logout()
        } catch (error) {
          console.error('Logout error:', error)
        } finally {
          get().clearAuth()
        }
      },

      logoutAll: async () => {
        try {
          await authApi.logoutAll()
        } catch (error) {
          console.error('Logout all error:', error)
        } finally {
          get().clearAuth()
        }
      },

      fetchUser: async () => {
        if (!get().token) return
        
        set({ isLoading: true })
        
        try {
          const response = await authApi.getUser()
          set({ 
            user: response.data, 
            isAuthenticated: true, 
            isLoading: false 
          })
        } catch (error) {
          console.error('Fetch user error:', error)
          get().clearAuth()
        }
      },

      setUser: (user: User) => {
        set({ user, isAuthenticated: true })
      },

      setToken: (token: string) => {
        set({ token })
        localStorage.setItem('auth_token', token)
      },

      clearAuth: () => {
        set({ 
          user: null, 
          token: null, 
          isAuthenticated: false, 
          isLoading: false 
        })
        localStorage.removeItem('auth_token')
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
)