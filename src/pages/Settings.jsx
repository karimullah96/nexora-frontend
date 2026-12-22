
import { useState } from 'react'
import API from '../services/api'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import './Settings.css'

function Settings() {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [showPasswords, setShowPasswords] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    setMessageType('')

    if (newPassword !== confirmPassword) {
      setMessage('New passwords do not match.')
      setMessageType('error')
      return
    }

    if (newPassword.length < 6) {
      setMessage('New password must contain at least 6 characters.')
      setMessageType('error')
      return
    }

    setLoading(true)

    try {
      const token = localStorage.getItem('token')

      const response = await API.put(
        '/api/change-password',
        { currentPassword, newPassword },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(response.data.message)
      setMessageType('success')

      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to change password.'
      )
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-content">
        <Topbar />

        <div className="settings-page">

          <div className="settings-heading">
            <div>
              <span className="settings-label">ACCOUNT PREFERENCES</span>
              <h1>Settings</h1>
              <p>Manage your account security and password.</p>
            </div>

            <div className="settings-security-badge">
              <span>🔒</span>
              Account Security
            </div>
          </div>

          <section className="password-panel">

            <div className="password-panel-heading">
              <div className="password-icon">🔐</div>

              <div>
                <h2>Change Password</h2>
                <p>Keep your account secure with a strong password.</p>
              </div>
            </div>

            <div className="password-info">
              <span>🛡️</span>
              <p>
                Choose a password with at least 6 characters.
                Never share your password with anyone.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="password-form">

              <div className="password-field">
                <label>Current Password</label>
                <input
                  type={showPasswords ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  placeholder="Enter your current password"
                  autoComplete="current-password"
                  required
                />
              </div>

              <div className="password-field">
                <label>New Password</label>
                <input
                  type={showPasswords ? 'text' : 'password'}
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="Enter your new password"
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
              </div>

              <div className="password-field">
                <label>Confirm New Password</label>
                <input
                  type={showPasswords ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your new password"
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
              </div>

              <label className="show-password-option">
                <input
                  type="checkbox"
                  checked={showPasswords}
                  onChange={e => setShowPasswords(e.target.checked)}
                />
                Show passwords
              </label>

              {message && (
                <div className={`password-message ${messageType}`}>
                  {messageType === 'success' ? '✓' : '⚠'}
                  <span>{message}</span>
                </div>
              )}

              <button
                type="submit"
                className="update-password-btn"
                disabled={loading}
              >
                {loading ? 'Updating...' : 'Update Password'}
                {!loading && <span>→</span>}
              </button>

            </form>
          </section>

        </div>
      </main>
    </div>
  )
}

export default Settings
