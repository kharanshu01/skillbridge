import { Navigate, useLocation, Link } from 'react-router-dom'
import { useAuth, dashboardPath } from '../context/AuthContext.jsx'

// role: 'student' | 'organization' | 'institution' | 'admin'
export default function ProtectedRoute({ role, children }) {
  const { loading, session, profile, isAdmin, signOut, isConfigured } = useAuth()
  const location = useLocation()

  if (!isConfigured) return <Navigate to="/login" replace />
  if (loading) return <p className="container-page py-24 text-center text-muted" role="status">Loading…</p>
  if (!session) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  if (!profile && !isAdmin) {
    return (
      <div className="container-page py-24 text-center">
        <p className="text-muted">Setting up your account… If this stays here, sign out and sign in again.</p>
        <button onClick={signOut} className="btn-outline mt-4">Sign out</button>
      </div>
    )
  }
  const allowed = role === 'admin' ? isAdmin : !isAdmin && profile?.role === role
  if (!allowed) return <Navigate to={dashboardPath(profile, isAdmin)} replace />
  return children
}
