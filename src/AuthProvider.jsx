import { useState } from 'react'
import { AuthContext } from './auth-context.js'

const STORAGE_KEY = 'margin-notes-user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const username = window.localStorage.getItem(STORAGE_KEY)
    return username ? { username } : null
  })

  function login(username) {
    const authenticatedUser = { username: username.trim() }
    window.localStorage.setItem(STORAGE_KEY, authenticatedUser.username)
    setUser(authenticatedUser)
  }

  function logout() {
    window.localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
