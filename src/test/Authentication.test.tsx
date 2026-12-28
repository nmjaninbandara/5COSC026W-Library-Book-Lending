import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  MemoryRouter,
  Routes,
  Route
} from 'react-router-dom'
import Login from '../pages/Login'
import AuthProvider from '../store/AuthProvider'
import ProtectedRoute from '../components/common/ProtectedRoute'

describe('Authentication Functionality', () => {

  // Test 9 - Invalid login

  it('displays an error for invalid login credentials', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>
    )

    // Find input fields
    const emailInput = screen.getByLabelText('Email Address')

    const passwordInput = screen.getByLabelText('Password')

    // Enter incorrect credentials
    await user.type(emailInput, 'wrong@example.com')

    await user.type(passwordInput, 'Wrong123')

    // Click login button
    await user.click(
      screen.getByRole('button', { name: /sign in/i })
    )

    // Check error message
    expect(
      screen.getByText('Invalid email or password.')
    ).toBeInTheDocument()

    // Confirm no token was created
    expect(
      localStorage.getItem('libora_token')
    ).toBeNull()
  })

  // Test 10 - Protected route redirection

  it('redirects unauthenticated users to login', async () => {
    localStorage.clear()

    render(
      <MemoryRouter initialEntries={['/manage']}>
        <AuthProvider>
          <Routes>

            <Route
              path="/login"
              element={<Login />}
            />

            <Route element={<ProtectedRoute />}>
              <Route
                path="/manage"
                element={<h1>Manage Books</h1>}
              />
            </Route>

          </Routes>
        </AuthProvider>
      </MemoryRouter>
    )

    // Check login page appears
    expect(
      await screen.findByText('Welcome back!')
    ).toBeInTheDocument()

    // Check protected content is hidden
    expect(
      screen.queryByText('Manage Books')
    ).not.toBeInTheDocument()
  })

})