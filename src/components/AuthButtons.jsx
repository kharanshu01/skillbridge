import { Link } from 'react-router-dom'
import { useAuth, dashboardPath } from '../context/AuthContext.jsx'

export default function AuthButtons() {
  const { session, profile, isAdmin, signOut } = useAuth()
  if (session) {
    return (
      <>
        <Link to={dashboardPath(profile, isAdmin)} className="btn-primary flex-1">Dashboard</Link>
        <button onClick={signOut} className="btn-outline flex-1">Log out</button>
      </>
    )
  }
  return (
    <>
      <Link to="/login" className="btn-outline flex-1">Login</Link>
      <Link to="/register" className="btn-primary flex-1">Get Started</Link>
    </>
  )
}
