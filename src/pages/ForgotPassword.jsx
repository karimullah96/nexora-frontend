
import { useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../services/api'

function ForgotPassword() {
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')

    async function handleSubmit(e) {
        e.preventDefault()

        try {
            const response = await API.post(
                '/api/forgot-password',
                { email }
            )

            setMessage(response.data.message)

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to send reset email.'
            )
        }
    }

    return (
        <div className="login-page">
            <h2 className="login-logo">NEXORA</h2>

            <h1>Forgot Password?</h1>

            <p>
                Don't worry! Enter your registered email
                and we'll send you a reset link.
            </p>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button type="submit">
                    Send Reset Link
                </button>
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

export default ForgotPassword
