
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

function Register() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    phone: '',
    password: ''
  })

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const response = await API.post('/api/register', {
        ...formData,
        age: Number(formData.age)
      })

      alert(response.data.message || 'Registration successful! Please login.')

      navigate('/login')

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Registration failed!'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <h2 className="login-logo">NEXORA</h2>

      <h1>Create Account</h1>
      <p>Join Nexora today</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Enter your age"
          value={formData.age}
          onChange={handleChange}
          min="1"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Enter your phone (optional)"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Create a password"
          value={formData.password}
          onChange={handleChange}
          minLength={6}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      {message && <p>{message}</p>}

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>

      <div className="login-footer">
        © 2026 Nexora. All rights reserved.
      </div>
    </div>
  )
}

export default Register
