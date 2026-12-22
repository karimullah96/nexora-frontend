
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api'

function Topbar({ user }) {
  const [notifications, setNotifications] = useState([])
  const navigate = useNavigate()

  const imageUrl = user?.profileImage
    ? user.profileImage.startsWith('http')
      ? user.profileImage
      : `http://localhost:3000/uploads/${user.profileImage}`
    : null

  useEffect(() => {
    async function getNotifications() {
      try {
        const token = localStorage.getItem('token')

        const response = await API.get('/api/notifications', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        setNotifications(response.data.notifications)
      } catch (error) {
        console.log('Unable to load notifications')
      }
    }

    getNotifications()
  }, [])

  const unreadCount = notifications.filter(
    notification => !notification.isRead
  ).length

  return (
    <header className="topbar">
      <h2>Dashboard</h2>

      <div className="topbar-user">

        <button
          className="notification-bell"
          onClick={() => navigate('/notifications')}
          title="Notifications"
        >
          🔔

          {unreadCount > 0 && (
            <span className="notification-count">
              {unreadCount}
            </span>
          )}
        </button>

        <span>Welcome, {user?.name || 'User'}</span>

        {imageUrl ? (
          <img
            src={imageUrl}
            alt="User"
            className="topbar-avatar"
          />
        ) : (
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
        )}
      </div>
    </header>
  )
}

export default Topbar
