import Seo from '../components/Seo.jsx'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthCard, Field, Notice } from '../components/Form.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { isConfigured, signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError(''); setBusy(true)
    const { error } = await signIn(email.trim(), password)
    setBusy(false)
    if (error) setError(error.message)
    else navigate('/dashboard', { replace: true })
  }

  return (
    <AuthCard title="Welcome back" subtitle="Log in to your SkillBridge account.">
      <Seo title="Login | SkillBridge" />
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email" id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Password" id="password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <Notice>{error}</Notice>}
        <button className="btn-primary w-full" disabled={busy || !isConfigured}>{busy ? 'Logging in…' : 'Log in'}</button>
      </form>
      <p className="text-sm"><Link to="/forgot-password" className="font-medium text-primary">Forgot password?</Link></p>
      <p className="text-sm text-muted">New here? <Link to="/register" className="font-medium text-primary">Create an account</Link></p>
    </AuthCard>
  )
}
