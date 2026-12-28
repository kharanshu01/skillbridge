import Seo from '../components/Seo.jsx'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Clock, CheckCircle2, ListChecks, Building2 } from 'lucide-react'
import { formatDate } from '../data/challenges.js'
import { useChallenge } from '../lib/useChallenges.js'
import { useAuth } from '../context/AuthContext.jsx'
import { supabase } from '../lib/supabase.js'
import { Notice, TextArea } from '../components/Form.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import ReportBox from '../components/ReportBox.jsx'

function Block({ icon: Icon, title, items }) {
  if (!items?.length) return null
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="flex items-center gap-2 font-bold"><Icon size={18} className="text-primary" /> {title}</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-700">
        {items.map((i) => <li key={i} className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />{i}</li>)}
      </ul>
    </section>
  )
}

function ApplyBox({ c }) {
  const { session, profile, isAdmin } = useAuth()
  const [existing, setExisting] = useState(undefined) // undefined = loading, null = none
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState(null)
  const isStudent = Boolean(session) && profile?.role === 'student' && !isAdmin
  const uid = session?.user?.id

  useEffect(() => {
    if (!isStudent) return
    supabase.from('applications').select('status').eq('challenge_id', c.id).eq('student_id', uid).maybeSingle()
      .then(({ data }) => setExisting(data ?? null))
  }, [isStudent, c.id, uid])

  if (!session) return <Link to="/login" className="btn-primary w-full">Log in to apply</Link>
  if (!isStudent) return <p className="text-sm text-muted">Only student accounts can apply to challenges.</p>
  if (existing === undefined) return <p className="text-sm text-muted">Checking your application…</p>
  if (existing) return <div className="flex items-center gap-2 text-sm">Your application: <StatusBadge status={existing.status} /></div>

  const apply = async (e) => {
    e.preventDefault(); setBusy(true); setMsg(null)
    const { error } = await supabase.from('applications').insert({ challenge_id: c.id, student_id: uid, application_message: message.trim() || null })
    setBusy(false)
    if (error) {
      setMsg({ kind: 'error', text: error.code === '23505' ? 'You have already applied to this challenge.' : 'Could not apply. The challenge may be closed or past its deadline. (' + error.message + ')' })
    } else setExisting({ status: 'pending' })
  }

  return (
    <form onSubmit={apply} className="space-y-3">
      <TextArea label="Why are you a good fit? (optional)" id="msg" maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} />
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      <button className="btn-primary w-full" disabled={busy}>{busy ? 'Applying…' : 'Apply to this challenge'}</button>
    </form>
  )
}

export default function ChallengeDetails() {
  const { id } = useParams()
  const { challenge: c, loading } = useChallenge(id)

  if (loading) return <p className="container-page py-24 text-center text-muted">Loading…</p>
  if (!c) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-bold">Challenge not found</h1>
        <p className="mt-2 text-muted">It may have been removed or the link is wrong.</p>
        <Link to="/challenges" className="btn-primary mt-6">Browse all challenges</Link>
      </div>
    )
  }

  return (
    <div className="container-page py-10">
      <Seo title={`${c.title} | SkillBridge`} />
      <Link to="/challenges" className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink"><ArrowLeft size={16} /> All challenges</Link>
      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-primary">{c.category}</span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">{c.difficulty}</span>
              {c.status && c.status !== 'published' && <StatusBadge status={c.status} />}
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{c.title}</h1>
            <p className="mt-3 whitespace-pre-line text-slate-700">{c.description}</p>
          </div>
          <Block icon={ListChecks} title="Requirements" items={c.requirements} />
          <Block icon={CheckCircle2} title="What you will submit" items={c.deliverables} />
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="flex items-center gap-2 font-bold"><Building2 size={18} className="text-primary" /> About the organization</h2>
            <p className="mt-2 text-sm font-semibold">{c.organization}</p>
            {c.organizationAbout && <p className="mt-1 text-sm text-muted">{c.organizationAbout}</p>}
            {c.organizationWebsite && <a href={c.organizationWebsite} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-medium text-primary underline">Organization website</a>}
          </section>
        </div>

        <aside className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
          {c.deadline && <div className="flex items-center gap-2 text-sm"><CalendarDays size={16} className="text-muted" /> Deadline: <b>{formatDate(c.deadline)}</b></div>}
          {c.duration && <div className="flex items-center gap-2 text-sm"><Clock size={16} className="text-muted" /> Expected effort: <b>{c.duration}</b></div>}
          {c.skills?.length > 0 && (
            <div>
              <p className="text-sm font-semibold">Skills you will show</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {c.skills.map((s) => <span key={s} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">{s}</span>)}
              </div>
            </div>
          )}
          <ApplyBox c={c} />
          <ReportBox challengeId={c.id} />
        </aside>
      </div>
    </div>
  )
}
