import { useContext } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../useAuth.js'
import { ThemeContext } from '../theme-context.js'

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-title" to="/">Margin Notes</Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link to="/blog">Blog posts</Link>
          <Link to="/posts/1">Featured post</Link>
          <Link to="/contact">Contact</Link>
          {user
            ? <button className="nav-action" type="button" onClick={handleLogout}>Log out</button>
            : <Link to="/login">Log in</Link>}
          <button className="theme-toggle" type="button" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header