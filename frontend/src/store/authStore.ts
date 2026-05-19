import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, LoginDto, RegisterDto } from '@/types'
import api from '@/lib/api'
import toast from 'react-hot-toast'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean

  login: (dto: LoginDto) => Promise<boolean>
  register: (dto: RegisterDto) => Promise<boolean>
  logout: () => void
  fetchMe: () => Promise<void>
  setUser: (user: User) => void  // ← qo'shildi
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (dto) => {
        set({ isLoading: true })
        try {
          const { data } = await api.post('/auth/login', dto)
          localStorage.setItem('accessToken', data.accessToken)
          localStorage.setItem('refreshToken', data.refreshToken)
          set({ user: data.user, isAuthenticated: true })
          toast.success(`Xush kelibsiz, ${data.user.fullName}!`)
          return true
        } catch {
          return false
        } finally {
          set({ isLoading: false })
        }
      },

      register: async (dto) => {
        set({ isLoading: true })
        try {
          const { data } = await api.post('/auth/register', dto)
          localStorage.setItem('accessToken', data.accessToken)
          localStorage.setItem('refreshToken', data.refreshToken)
          set({ user: data.user, isAuthenticated: true })
          toast.success('Ro\'yxatdan muvaffaqiyatli o\'tdingiz!')
          return true
        } catch {
          return false
        } finally {
          set({ isLoading: false })
        }
      },

      logout: () => {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        set({ user: null, isAuthenticated: false })
        toast.success('Chiqdingiz')
      },

      fetchMe: async () => {
        try {
          const { data } = await api.get('/auth/me')
          set({ user: data, isAuthenticated: true })
        } catch {
          set({ user: null, isAuthenticated: false })
        }
      },

      setUser: (user: User) => {  // ← qo'shildi
        set({ user })
      },
    }),
    { name: 'hobi-auth', partialize: s => ({ user: s.user, isAuthenticated: s.isAuthenticated }) }
  )
)