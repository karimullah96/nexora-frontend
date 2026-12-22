
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

function Login() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const [message, setMessage] = useState('')

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    async function handleSubmit(e) {
        e.preventDefault()

        try {
            const response = await API.post('/api/login', formData)

            localStorage.setItem('token', response.data.token)
            navigate('/dashboard')

        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Login failed!'
            )
        }
    }

    return (
        <div className="login-page">
            <h2 className="login-logo">NEXORA</h2>

            <h1>Welcome Back</h1>
            <p>Login to your Nexora account</p>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <p className="forgot-password-link">
                    <Link to="/forgot-password">
                        Forgot Password?
                    </Link>
                </p>

                <button type="submit">Login</button>
            </form>

            {message && <p>{message}</p>}

            <p>
                Don't have an account? <Link to="/register">Register</Link>
            </p>
            <div className="login-footer">
                © 2026 Nexora. All rights reserved.
            </div>
        </div>
    )
}

export default Login
