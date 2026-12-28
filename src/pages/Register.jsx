import { useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { GraduationCap, Building2, School } from 'lucide-react'
import { AuthCard, Field, Notice } from '../components/Form.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const roles = [
  ['student', 'Student', GraduationCap],
  ['organization', 'Organization', Building2],
  ['institution', 'College', School],
]

export default function Register() {
  const { isConfigured, signUp } = useAuth()
  const [role, setRole] = useState('student')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const [agree, setAgree] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (password.length < 8) return setError('Password must be at least 8 characters.')
    if (!agree) return setError('Please accept the Terms and Privacy Policy to continue.')
    setBusy(true)
    const { data, error } = await signUp(email.trim(), password, fullName.trim(), role)
    setBusy(false)
    if (error) return setError(error.message)
    if (data.session) window.location.assign('/dashboard')
    else setDone(true)
  }

  if (done) {
    return (
      <AuthCard title="Check your email">
        <Notice kind="ok">We sent a confirmation link to {email}. Open it, then log in.</Notice>
        <Link to="/login" className="btn-primary w-full">Go to login</Link>
      </AuthCard>
    )
  }

  return (
    <AuthCard title="Create your account" subtitle="Choose how you will use SkillBridge.">
      <Seo title="Register | SkillBridge" />
      <form onSubmit={submit} className="space-y-4">
        <fieldset>
          <legend className="mb-2 text-sm font-medium">I am a</legend>
          <div className="grid grid-cols-3 gap-2">
            {roles.map(([v, label, Icon]) => (
              <label key={v} className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-3 text-xs font-semibold ${role === v ? 'border-primary bg-blue-50 text-primary' : 'border-slate-300'}`}>
                <input type="radio" name="role" value={v} checked={role === v} onChange={() => setRole(v)} className="sr-only" />
                <Icon size={20} />{label}
              </label>
            ))}
          </div>
        </fieldset>
        <Field label={role === 'student' ? 'Full name' : 'Contact person name'} id="name" required minLength={2} value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <Field label="Email" id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Password" id="password" type="password" required autoComplete="new-password" hint="At least 8 characters." value={password} onChange={(e) => setPassword(e.target.value)} />
        <label className="flex items-start gap-2 text-xs text-slate-700"><input type="checkbox" className="mt-0.5" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <span>I agree to the <Link to="/terms" target="_blank" className="font-semibold text-primary underline">Terms and Conditions</Link> and <Link to="/privacy" target="_blank" className="font-semibold text-primary underline">Privacy Policy</Link>.</span></label>
        {error && <Notice>{error}</Notice>}
        <button className="btn-primary w-full" disabled={busy || !isConfigured}>{busy ? 'Creating…' : 'Create account'}</button>
      </form>
      <p className="text-sm text-muted">Already have an account? <Link to="/login" className="font-medium text-primary">Log in</Link></p>
    </AuthCard>
  )
}
