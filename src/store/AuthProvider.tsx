import { useState } from 'react'
import type { ReactNode } from 'react'
import type { User } from '../types/User'
import { AuthContext } from './AuthContext'
import {
  loginUser,
  logoutUser,
  getCurrentUser
} from '../services/authService'

interface AuthProviderProps {
  children: ReactNode
}

function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(
    () => getCurrentUser()
  )

  // Login
  function login(email: string, password: string) {
    const loggedInUser = loginUser(email, password)

    setUser(loggedInUser)
  }

  // Logout
  function logout() {
    logoutUser()
    setUser(null)
  }

  // Authentication status
  const isAuthenticated = user !== null

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider