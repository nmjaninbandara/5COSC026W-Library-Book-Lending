import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn
} from 'lucide-react'
import useAuth from '../hooks/useAuth'
import '../styles/Login.css'

function Login() {
  const { login, isAuthenticated } = useAuth()

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [loginError, setLoginError] = useState('')

  // Redirect logged-in users
  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  // Handle login
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setEmailError('')
    setPasswordError('')
    setLoginError('')

    let isValid = true

    // Email validation
    if (!email.trim()) {
      setEmailError('Email is required.')
      isValid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Enter a valid email address.')
      isValid = false
    }

    // Password validation
    if (!password) {
      setPasswordError('Password is required.')
      isValid = false
    } else if (password.length < 6) {
      setPasswordError(
        'Password must contain at least 6 characters.'
      )
      isValid = false
    }

    if (!isValid) {
      return
    }

    try {
      login(email, password)
      navigate('/', { replace: true })
    } catch {
      setLoginError('Invalid email or password.')
    }
  }

  return (
    <div className="login-page">

      {/* Left Branding Section */}
      <div className="login-brand">

        <div className="login-brand-content">

            <div className="login-logo">
                <img
                    src={`${import.meta.env.BASE_URL}images/libora-logo.webp`}
                    alt="Libora"
                    className="login-logo-image"
                />
            </div>

          <p className="login-subtitle">
            Library Lending System
          </p>

          <h2>
            Discover.
            <br />
            Borrow.
            <br />
            Explore.
          </h2>

          <p className="login-description">
            Discover your next favourite book, manage your
            borrowings and explore a world of knowledge.
          </p>

        </div>
      </div>

      {/* Right Login Section */}
      <div className="login-section">

        <div className="login-container">

          <div className="login-icon">
            <BookOpen size={34} />
          </div>

          <h2>Welcome back!</h2>

          <p className="login-intro">
            Sign in to your Libora account.
          </p>

          {/* Login Error */}
          {loginError && (
            <div className="login-error" role="alert">
              {loginError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>

            {/* Email */}
            <div className="login-field">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="login-input">
                <Mail size={20} aria-hidden="true" />

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={
                    emailError ? 'email-error' : undefined
                  }
                />
              </div>

              {emailError && (
                <span
                  id="email-error"
                  className="login-field-error"
                  role="alert"
                >
                  {emailError}
                </span>
              )}

            </div>

            {/* Password */}
            <div className="login-field">

              <label htmlFor="password">
                Password
              </label>

              <div className="login-input">
                <Lock size={20} aria-hidden="true" />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  autoComplete="current-password"
                  required
                  aria-invalid={Boolean(passwordError)}
                  aria-describedby={
                    passwordError ? 'password-error' : undefined
                  }
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                >
                  {showPassword
                    ? <EyeOff size={20} />
                    : <Eye size={20} />}
                </button>

              </div>

              {passwordError && (
                <span
                  id="password-error"
                  className="login-field-error"
                  role="alert"
                >
                  {passwordError}
                </span>
              )}

            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="login-button"
            >
              <LogIn size={20} />
              Sign In
            </button>

          </form>

          {/* Demo Credentials */}
          <div className="demo-credentials">
            <h3>Demo Account</h3>

            <p>
              <strong>Email:</strong> janin@libora.com
            </p>

            <p>
              <strong>Password:</strong> Libora123
            </p>
          </div>

          <p className="login-footer">
            © 2026 Libora Library Lending System
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login