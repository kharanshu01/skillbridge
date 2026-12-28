import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthCard, Field, Notice } from '../components/Form.jsx'
import { supabase } from '../lib/supabase.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function ForgotPassword() {
  const { isConfigured } = useAuth()
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setMsg(null)
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin + '/reset-password' })
    setBusy(false)
    setMsg(error ? { kind: 'error', text: error.message } : { kind: 'ok', text: 'If an account exists for that email, a reset link is on its way.' })
  }

  return (
    <AuthCard title="Reset your password" subtitle="We will email you a reset link.">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email" id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
        <button className="btn-primary w-full" disabled={busy || !isConfigured}>{busy ? 'Sending…' : 'Send reset link'}</button>
      </form>
      <Link to="/login" className="text-sm font-medium text-primary">Back to login</Link>
    </AuthCard>
  )
}
