
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

function Dashboard() {
    const [user, setUser] = useState(null)
    const [totalUsers, setTotalUsers] = useState(0)
    const [adminUsers, setAdminUsers] = useState(0)
    const [normalUsers, setNormalUsers] = useState(0)
    const [recentUsers, setRecentUsers] = useState([])
    const [message, setMessage] = useState('Loading...')
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem('token')

        const config = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

        async function getProfile() {
            try {
                const response = await API.get('/api/profile', config)
                setUser(response.data.user)
                setMessage('')
            } catch (error) {
                setMessage('Unable to load your profile.')
            }
        }

        async function getTotalUsers() {
            try {
                const response = await API.get('/api/users/count', config)
                setTotalUsers(response.data.totalUsers)
                setAdminUsers(response.data.adminUsers)
                setNormalUsers(response.data.normalUsers)
                setRecentUsers(response.data.recentUsers)
            } catch (error) {
                console.log('Unable to load user count')
            }
        }

        getProfile()
        getTotalUsers()
    }, [])

    function handleLogout() {
        localStorage.removeItem('token')
        navigate('/login')
    }

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-content">
                <Topbar user={user} />

                {message && <p>{message}</p>}

                {user && (
                    <>
                        <div className="dashboard-welcome">
                            <h1>Welcome back, {user.name}!</h1>
                            <p>
                                Here's what's happening with your Nexora account today.
                            </p>
                        </div>

                        <div className="dashboard-stats">
                            <div className="stat-card">
                                <div className="stat-icon">👥</div>
                                <p>Total Users</p>
                                <h2>{totalUsers}</h2>
                                <span>Registered Nexora users</span>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon">🛡️</div>
                                <p>Admin Users</p>
                                <h2>{adminUsers}</h2>
                                <span>Users with admin access</span>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon">👤</div>
                                <p>Normal Users</p>
                                <h2>{normalUsers}</h2>
                                <span>Regular registered users</span>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon">✉️</div>
                                <p>Your Email</p>
                                <h2 className="email-value">{user.email}</h2>
                                <span>Registered email address</span>
                            </div>
                        </div>

<div className="recent-users-card">
  <h2>Recent Registrations</h2>

  {recentUsers.length === 0 ? (
    <p>No recent users found.</p>
  ) : (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Joined</th>
        </tr>
      </thead>

      <tbody>
        {recentUsers.map(user => (
          <tr key={user._id}>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.role}</td>
            <td>
              {user.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : 'N/A'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>


                        <div className="dashboard-welcome-card">
                            <h2>Welcome to Nexora</h2>
                            <p>
                                Manage your profile, update your account settings,
                                and explore your dashboard from one place.
                            </p>
                        </div>
                    </>
                )}

                <button className="logout-button" onClick={handleLogout}>
                    Logout
                </button>
            </main>
        </div>
    )
}

export default Dashboard
