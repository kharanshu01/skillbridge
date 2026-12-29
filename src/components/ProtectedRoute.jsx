import { Navigate, useLocation, Link } from 'react-router-dom'
import { useAuth, dashboardPath } from '../context/AuthContext.jsx'
import { SITE, mailtoLink } from '../config/site.js'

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
  if (profile?.is_suspended && !isAdmin) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-bold">Your account is suspended</h1>
        <p className="mx-auto mt-2 max-w-md text-muted">Access to SkillBridge has been paused for this account. If you think this is a mistake, contact us at {SITE.email}.</p>
        <div className="mt-6 flex justify-center gap-3"><a href={mailtoLink('Suspended account')} className="btn-primary">Email support</a><button onClick={signOut} className="btn-outline">Log out</button></div>
      </div>
    )
  }
  const allowed = role === 'admin' ? isAdmin : !isAdmin && profile?.role === role
  if (!allowed) return <Navigate to={dashboardPath(profile, isAdmin)} replace />
  return children
}
