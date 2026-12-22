
import { useEffect, useState } from 'react'
import API from '../services/api'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import './Notifications.css'

function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [user, setUser] = useState(null)
  const [message, setMessage] = useState('Loading notifications...')
  const [users, setUsers] = useState([])
  const [title, setTitle] = useState('')
  const [notificationMessage, setNotificationMessage] = useState('')
  const [selectedUser, setSelectedUser] = useState('')

  const token = localStorage.getItem('token')
  const config = {
    headers: { Authorization: `Bearer ${token}` }
  }

  useEffect(() => {
    async function getData() {
      try {
        const profileResponse = await API.get('/api/profile', config)
        const currentUser = profileResponse.data.user
        setUser(currentUser)

        const notificationResponse = await API.get('/api/notifications', config)
        setNotifications(notificationResponse.data.notifications)

        if (currentUser?.role === 'admin') {
          const usersResponse = await API.get('/api/users', config)
          setUsers(usersResponse.data)
        }

        setMessage('')
      } catch (error) {
        console.log('Notifications loading error:', error.response?.data || error)
        setMessage('Unable to load notifications.')
      }
    }

    getData()
  }, [])

  async function markAsRead(id) {
    try {
      await API.put(`/api/notifications/${id}/read`, {}, config)

      setNotifications(previous =>
        previous.map(notification =>
          notification._id === id
            ? { ...notification, isRead: true }
            : notification
        )
      )
    } catch (error) {
      alert('Unable to mark notification as read.')
    }
  }

  async function sendNotification(e) {
    e.preventDefault()

    try {
      await API.post(
        '/api/notifications',
        { userId: selectedUser, title, message: notificationMessage },
        config
      )

      alert('Notification sent successfully!')

      setSelectedUser('')
      setTitle('')
      setNotificationMessage('')
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to send notification.')
    }
  }

  const unreadCount = notifications.filter(
    notification => !notification.isRead
  ).length

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-content">
        <Topbar user={user} />

        <div className="notifications-page">

          <div className="notifications-heading">
            <div>
              <span className="notifications-label">NEXORA CENTER</span>
              <h1>Notifications</h1>
              <p>Stay updated with important account messages and announcements.</p>
            </div>

            <div className="notification-summary">
              <span>Unread messages</span>
              <strong>{unreadCount}</strong>
            </div>
          </div>

          {message && <p>{message}</p>}

          {!message && (
            <>
              {user?.role === 'admin' && (
                <section className="send-notification-panel">
                  <div className="notification-section-heading">
                    <div className="notification-heading-icon">✉</div>
                    <div>
                      <h2>Send a Notification</h2>
                      <p>Send an important message to a Nexora user.</p>
                    </div>
                  </div>

                  <form onSubmit={sendNotification} className="notification-form">

                    <div className="notification-field">
                      <label>Select Recipient</label>
                      <select
                        value={selectedUser}
                        onChange={e => setSelectedUser(e.target.value)}
                        required
                      >
                        <option value="">Choose a user</option>
                        {users.map(item => (
                          <option key={item._id} value={item._id}>
                            {item.name} ({item.email})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="notification-field">
                      <label>Notification Title</label>
                      <input
                        type="text"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="e.g. Important Account Update"
                        required
                      />
                    </div>

                    <div className="notification-field">
                      <label>Your Message</label>
                      <textarea
                        value={notificationMessage}
                        onChange={e => setNotificationMessage(e.target.value)}
                        placeholder="Write your notification here..."
                        rows="4"
                        required
                      />
                    </div>

                    <button type="submit" className="send-notification-btn">
                      Send Notification <span>→</span>
                    </button>

                  </form>
                </section>
              )}

              <section className="my-notifications-panel">
                <div className="notification-section-heading">
                  <div className="notification-heading-icon">🔔</div>
                  <div>
                    <h2>Your Notifications</h2>
                    <p>Messages and updates sent to your account.</p>
                  </div>
                </div>

                {notifications.length === 0 ? (
                  <div className="empty-notifications">
                    <div>🔔</div>
                    <h3>You're all caught up!</h3>
                    <p>You don't have any notifications yet.</p>
                  </div>
                ) : (
                  notifications.map(notification => (
                    <div
                      key={notification._id}
                      className={`notification-card ${notification.isRead ? 'read' : 'unread'}`}
                    >
                      <div className="notification-status-icon">
                        {notification.isRead ? '✓' : '●'}
                      </div>

                      <div className="notification-card-content">
                        <div className="notification-card-top">
                          <h3>{notification.title}</h3>
                          <span className={notification.isRead ? 'read-badge' : 'unread-badge'}>
                            {notification.isRead ? 'Read' : 'New'}
                          </span>
                        </div>

                        <p>{notification.message}</p>

                        <small>
                          {new Date(notification.createdAt).toLocaleString()}
                        </small>
                      </div>

                      {!notification.isRead && (
                        <button
                          className="mark-read-btn"
                          onClick={() => markAsRead(notification._id)}
                        >
                          Mark as Read
                        </button>
                      )}
                    </div>
                  ))
                )}
              </section>
            </>
          )}

        </div>
      </main>
    </div>
  )
}

export default Notifications
