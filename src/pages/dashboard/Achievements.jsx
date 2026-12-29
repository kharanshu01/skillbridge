import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Award, Lock } from 'lucide-react'
import Seo from '../../components/Seo.jsx'
import { Notice } from '../../components/Form.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { supabase } from '../../lib/supabase.js'
import { formatDate } from '../../data/challenges.js'

export default function Achievements() {
  const { user } = useAuth()
  const [d, setD] = useState(null)
  const [err, setErr] = useState('')
  useEffect(() => {
    Promise.all([
      supabase.from('submissions').select('id,status,challenges(title),reviews(score,verification_status,reviewed_at)').eq('student_id', user.id),
      supabase.from('applications').select('id', { count: 'exact', head: true }).eq('student_id', user.id).eq('status', 'accepted'),
    ]).then(([s, a]) => { if (s.error) setErr(s.error.message); setD({ subs: s.data || [], accepted: a.count || 0 }) })
  }, [user.id])

  if (!d) return <p className="text-muted">Loading…</p>
  const verified = d.subs.filter((s) => s.status === 'verified')
  const history = verified.flatMap((s) => s.reviews.filter((r) => r.verification_status === 'verified').map((r) => ({ id: s.id, title: s.challenges?.title, score: r.score, at: r.reviewed_at }))).sort((a, b) => new Date(b.at) - new Date(a.at))
  const best = Math.max(0, ...history.map((h) => h.score))
  const badges = [
    ['Accepted to a project', d.accepted >= 1, 'Get accepted to your first challenge.'],
    ['First verified project', verified.length >= 1, 'Have a submission verified by a reviewer.'],
    ['Three verified projects', verified.length >= 3, 'Reach three verified projects.'],
    ['Outstanding work', best >= 85, 'Earn a score of 85 or more on a verified project.'],
  ]
  return (
    <div className="max-w-3xl space-y-5">
      <Seo title="Achievements | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Achievements</h1>
      {err && <Notice>{err}</Notice>}
      <div className="grid gap-3 sm:grid-cols-2">
        {badges.map(([t, got, hint]) => (
          <div key={t} className={`flex items-center gap-3 rounded-2xl border p-4 ${got ? 'border-teal-200 bg-teal-50' : 'border-slate-200 bg-white'}`}>
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${got ? 'bg-accent text-white' : 'bg-slate-100 text-slate-400'}`}>{got ? <Award size={22} /> : <Lock size={20} />}</span>
            <div><p className="font-semibold">{t}</p><p className="text-xs text-muted">{got ? 'Unlocked' : hint}</p></div>
          </div>
        ))}
      </div>
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">Achievement history</h2>
        {history.length === 0 ? <p className="mt-2 text-sm text-muted">No verified work yet. <Link to="/student/projects" className="font-semibold text-primary underline">Open your projects</Link>.</p> : (
          <ul className="mt-3 divide-y divide-slate-100">{history.map((h, i) => <li key={i} className="flex justify-between gap-3 py-2 text-sm"><span>{h.title}</span><span className="flex items-center gap-3 text-muted">{h.score}/100 · {formatDate(h.at)}<Link to={`/certificate/${h.id}`} className="font-semibold text-primary underline">Certificate</Link></span></li>)}</ul>
        )}
      </section>
    </div>
  )
}
