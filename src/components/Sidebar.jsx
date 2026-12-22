
import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Nexora</h2>

      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/profile">My Profile</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/activities">Activity Logs</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
