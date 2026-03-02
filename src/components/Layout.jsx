import { NavLink, useNavigate } from 'react-router-dom'
import './layout.css'

function Layout({ children }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('tasks') // optional but clean
    navigate('/login')
  }

  return (
    <div>
      <nav className="nav">
        <NavLink to="/dashboard" className="nav-link">
          Dashboard
        </NavLink>

        <NavLink to="/tasks" className="nav-link">
          Tasks
        </NavLink>

        <NavLink to="/profile" className="nav-link">
          Profile
        </NavLink>

        <NavLink to="/reports" className="nav-link">
          Reports
        </NavLink>

        <NavLink to="/settings" className="nav-link">
          Settings
        </NavLink>

        <NavLink to="/help" className="nav-link">
          Help
        </NavLink>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      <main className="content">{children}</main>
    </div>
  )
}

export default Layout