

import { useEffect, useState } from 'react'
import API from '../services/api'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

function Activities() {
  const [activities, setActivities] = useState([])
  const [filter, setFilter] = useState('ALL')
  const [user, setUser] = useState(null)
  const [message, setMessage] = useState('Loading activities...')

  useEffect(() => {
    const token = localStorage.getItem('token')

    const config = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }

    async function getActivities() {
      try {
        const [activityResponse, profileResponse] = await Promise.all([
          API.get('/api/activities', config),
          API.get('/api/profile', config)
        ])

        setActivities(activityResponse.data.activities)
        setUser(profileResponse.data.user)
        setMessage('')
      } catch (error) {
        setMessage('Unable to load activities.')
      }
    }

    getActivities()
  }, [])

  const filteredActivities =
    filter === 'ALL'
      ? activities
      : activities.filter(activity => activity.action === filter)

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-content">
        <Topbar user={user} />

        <div className="dashboard-welcome">
          <h1>Activity Logs</h1>
          <p>Monitor recent user activities in Nexora.</p>
        </div>

        {message && <p>{message}</p>}

        {!message && (
          <>
            <div className="activity-filters">
              <button onClick={() => setFilter('ALL')}>All</button>
              <button onClick={() => setFilter('REGISTER')}>Register</button>
              <button onClick={() => setFilter('LOGIN')}>Login</button>
              <button onClick={() => setFilter('PROFILE_UPDATED')}>
                Profile Updated
              </button>
              <button onClick={() => setFilter('PASSWORD_CHANGED')}>
                Password Changed
              </button>
            </div>

            <div className="recent-users-card">
              <h2>Recent Activities</h2>

              {filteredActivities.length === 0 ? (
                <p>No activities found for this filter.</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Email</th>
                      <th>Activity</th>
                      <th>Details</th>
                      <th>Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredActivities.map(activity => (
                      <tr key={activity._id}>
                        <td>{activity.user?.name || 'Unknown'}</td>
                        <td>{activity.user?.email || 'N/A'}</td>
                        <td>{activity.action}</td>
                        <td>{activity.details}</td>
                        <td>
                          {new Date(activity.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default Activities
    