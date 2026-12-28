import { NavLink, useNavigate } from 'react-router-dom'
import { House, Library, Layers, Settings, LogOut } from 'lucide-react'
import useAuth from '../../hooks/useAuth'
import '../../styles/Sidebar.css'

export default function Sidebar() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    if (window.confirm('Are you sure you want to log out?')) {
      logout()
      navigate('/login', { replace: true })
    }
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img className="sidebar-logo-image"
          src={import.meta.env.BASE_URL + 'images/libora-logo.webp'} alt="Libora" />
      </div>
      <p className="sidebar-subtitle">Library Lending System</p>
      <nav className="sidebar-nav" aria-label="Main navigation">
        <NavLink to="/" end><House size={21} />Home</NavLink>
        <NavLink to="/books"><Library size={21} />Book Catalogue</NavLink>
        <NavLink to="/borrowings"><Layers size={21} />My Borrowings</NavLink>
        <NavLink to="/manage"><Settings size={21} />Manage Books</NavLink>
      </nav>
      <div className="sidebar-footer">
        <button type="button" onClick={handleLogout}><LogOut size={21} />Log out</button>
      </div>
    </aside>
  )
}
