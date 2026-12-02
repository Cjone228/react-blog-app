import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../useAuth.js'

function LoginPage() {
  const { user, login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const destination = location.state?.from?.pathname || '/blog'

  if (user) return <Navigate to={destination} replace />

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedUsername = username.trim()

    if (!normalizedUsername) {
      setError('Enter your username to continue.')
      return
    }
    if (password.length < 8) {
      setError('Your password must be at least 8 characters.')
      return
    }

    login(normalizedUsername)
    navigate(destination, { replace: true })
  }

  return (
    <section className="login-page" aria-labelledby="login-title">
      <p className="eyebrow">Welcome back</p>
      <h1 id="login-title">Come on in.</h1>
      <p className="login-page__intro">Log in to explore the blog and leave a note of your own.</p>
      <form className="login-form" onSubmit={handleSubmit}>
        <label htmlFor="login-username">Username</label>
        <input
          id="login-username"
          name="username"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />
        <label htmlFor="login-password">Password</label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        {error && <p className="error-message" role="alert">{error}</p>}
        <button type="submit">Log in</button>
      </form>
      <p className="login-page__back">New around here? <Link to="/">Start at the homepage</Link></p>
    </section>
  )
}

export default LoginPage
