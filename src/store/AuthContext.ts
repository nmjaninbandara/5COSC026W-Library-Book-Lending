import { createContext } from 'react'
import type { User } from '../types/User'

export interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => void
  logout: () => void
}

export const AuthContext = createContext<
  AuthContextType | undefined
>(undefined)