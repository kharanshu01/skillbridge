import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthCard, Field, Notice } from '../components/Form.jsx'
import { supabase } from '../lib/supabase.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function ResetPassword() {
  const { session, loading } = useAuth()
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    if (password.length < 8) return setMsg({ kind: 'error', text: 'Password must be at least 8 characters.' })
    const { error } = await supabase.auth.updateUser({ password })
    setMsg(error ? { kind: 'error', text: error.message } : { kind: 'ok', text: 'Password updated. You can now continue.' })
  }

  if (loading) return <p className="container-page py-24 text-center text-muted">Loading…</p>
  if (!session) {
    return (
      <AuthCard title="Reset link problem">
        <Notice>This reset link is invalid or has expired.</Notice>
        <Link to="/forgot-password" className="btn-primary w-full">Request a new link</Link>
      </AuthCard>
    )
  }
  return (
    <AuthCard title="Choose a new password">
      <form onSubmit={submit} className="space-y-4">
        <Field label="New password" id="password" type="password" required autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
        <button className="btn-primary w-full">Update password</button>
      </form>
      {msg?.kind === 'ok' && <Link to="/dashboard" className="text-sm font-medium text-primary">Go to dashboard</Link>}
    </AuthCard>
  )
}
