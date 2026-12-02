import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../useAuth.js'

function RequireAuth() {
  const { user } = useAuth()
  const location = useLocation()

  return user
    ? <Outlet />
    : <Navigate to="/login" state={{ from: location }} replace />
}

export default RequireAuth
