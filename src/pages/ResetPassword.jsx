
import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import API from '../services/api'

function ResetPassword() {
  const { token } = useParams()
  const navigate = useNavigate()

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    if (newPassword !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    try {
      const response = await API.post(
        `/api/reset-password/${token}`,
        { newPassword }
      )

      setMessage(response.data.message)

      setTimeout(() => {
        navigate('/login')
      }, 2000)

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Unable to reset password.'
      )
    }
  }

  return (
    <div className="login-page">
      <h2 className="login-logo">NEXORA</h2>

      <h1>Reset Password</h1>

      <p>Create a new password for your account.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="Enter new password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          minLength={6}
          required
        />

        <input
          type="password"
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          minLength={6}
          required
        />

        <button type="submit">Reset Password</button>
      </form>

      {message && <p>{message}</p>}

      <p>
        Remember your password? <Link to="/login">Login</Link>
      </p>

      <div className="login-footer">
        © 2026 Nexora. All rights reserved.
      </div>
    </div>
  )
}

export default ResetPassword
