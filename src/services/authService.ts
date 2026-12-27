import type { User } from '../types/User'

const TOKEN_KEY = 'libora_token'

const demoUser: User = {
  id: 1,
  name: 'Janin Bandara',
  email: 'janin@libora.com'
}

const demoPassword = 'Libora123'

// Simulated login
export function loginUser(
  email: string,
  password: string
): User {
  if (
    email.trim().toLowerCase() === demoUser.email &&
    password === demoPassword
  ) {
    const token = 'libora-demo-token'

    localStorage.setItem(TOKEN_KEY, token)

    return demoUser
  }

  throw new Error('Invalid email or password.')
}

// Get the current user
export function getCurrentUser(): User | null {
  const token = localStorage.getItem(TOKEN_KEY)

  if (token === 'libora-demo-token') {
    return demoUser
  }

  return null
}

// Logout
export function logoutUser(): void {
  localStorage.removeItem(TOKEN_KEY)
}