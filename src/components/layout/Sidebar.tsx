import { NavLink } from 'react-router-dom'
import {
  BookOpen,
  LayoutDashboard,
  Library,
  Layers,
  Settings,
  LogOut
} from 'lucide-react'
import '../../styles/Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <BookOpen size={38} />
        <h1>Libora</h1>
      </div>

      <p className="sidebar-subtitle">
        Library Lending System
      </p>

      <nav className="sidebar-nav">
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

      <div className="sidebar-footer">
        <button type="button" disabled>
          <LogOut size={21} />
          Log out
        </button>
      </div>
    </aside>
  )
}

export default Sidebar