import Seo from '../../components/Seo.jsx'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Notice } from '../../components/Form.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import ReviewList from './ReviewList.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { supabase } from '../../lib/supabase.js'

export default function StudentFeedback() {
  const { user } = useAuth()
  const [rows, setRows] = useState(null)
  const [err, setErr] = useState('')
  useEffect(() => {
    supabase.from('submissions').select('id,status,challenge_id,challenges(title),reviews(*)').eq('student_id', user.id).order('submitted_at', { ascending: false })
      .then(({ data, error }) => { if (error) setErr(error.message); setRows(data || []) })
  }, [user.id])

  return (
    <div className="space-y-4">
      <Seo title="Feedback and Reviews | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Feedback and reviews</h1>
      {err && <Notice>{err}</Notice>}
      {rows === null ? <p className="text-muted">Loading…</p> : rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">No submissions yet. Submit work from an active project to receive feedback.</p>
      ) : (
        <ul className="space-y-4">
          {rows.map((s) => (
            <li key={s.id} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                <Link to={`/student/projects/${s.challenge_id}`} className="font-bold hover:text-primary">{s.challenges?.title}</Link>
                <StatusBadge status={s.status === 'revision_requested' ? 'pending' : s.status} /><span className="text-xs text-muted">{s.status.replace('_', ' ')}</span>
              </div>
              {s.reviews?.length ? <ReviewList reviews={s.reviews} /> : <p className="text-sm text-muted">Waiting for review.</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
