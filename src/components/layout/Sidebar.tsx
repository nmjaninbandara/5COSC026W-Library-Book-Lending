import { NavLink, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  LayoutDashboard,
  Library,
  Layers,
  Settings,
  LogOut
} from 'lucide-react'
import useAuth from '../../hooks/useAuth'
import '../../styles/Sidebar.css'

function Sidebar() {
  const { logout } = useAuth()

  const navigate = useNavigate()

  // Handle logout
  function handleLogout() {
    const confirmed = window.confirm(
      'Are you sure you want to log out?'
    )

    if (confirmed) {
      logout()
      navigate('/login', { replace: true })
    }
  }

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <img
          src={`${import.meta.env.BASE_URL}images/libora-logo.webp`}
          alt="Libora"
          className="sidebar-logo-image"
        />
      </div>

      <p className="sidebar-subtitle">
        Library Lending System
      </p>

      {/* Navigation */}
      <nav className="sidebar-nav" aria-label="Main navigation">

        <NavLink to="/" end>
          <LayoutDashboard size={21} />
          Dashboard
        </NavLink>

        <NavLink to="/books">
          <Library size={21} />
          Book Catalogue
        </NavLink>

        <NavLink to="/borrowings">
          <Layers size={21} />
          My Borrowings
        </NavLink>

        <NavLink to="/manage">
          <Settings size={21} />
          Manage Books
        </NavLink>

      </nav>

      {/* Logout Button */}
      <div className="sidebar-footer">

        <button
          type="button"
          onClick={handleLogout}
        >
          <LogOut size={21} />
          Log out
        </button>

      </div>

    </aside>
  )
}

export default Sidebar