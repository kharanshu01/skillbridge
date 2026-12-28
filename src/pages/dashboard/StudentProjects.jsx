import Seo from '../../components/Seo.jsx'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Notice } from '../../components/Form.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { supabase } from '../../lib/supabase.js'
import { formatDate } from '../../data/challenges.js'

export default function StudentProjects() {
  const { user } = useAuth()
  const [rows, setRows] = useState(null)
  const [err, setErr] = useState('')
  useEffect(() => {
    supabase.from('applications').select('id,challenge_id,challenges(title,deadline,category,organizations(name))')
      .eq('student_id', user.id).eq('status', 'accepted').order('applied_at', { ascending: false })
      .then(({ data, error }) => { if (error) setErr(error.message); setRows(data || []) })
  }, [user.id])

  return (
    <div className="space-y-4">
      <Seo title="Active Projects | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Active projects</h1>
      {err && <Notice>{err}</Notice>}
      {rows === null ? <p className="text-muted">Loading…</p> : rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-muted">No accepted projects yet. Apply to a challenge and wait for the organization to accept you.</p>
          <Link to="/challenges" className="btn-primary mt-4">Explore challenges</Link>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {rows.map((a) => (
            <li key={a.id} className="rounded-2xl border border-slate-200 bg-white p-4">
              <h2 className="font-bold">{a.challenges?.title}</h2>
              <p className="text-sm text-muted">{a.challenges?.organizations?.name}{a.challenges?.deadline ? ` · due ${formatDate(a.challenges.deadline)}` : ''}</p>
              <Link to={`/student/projects/${a.challenge_id}`} className="btn-primary mt-3 !py-1.5">Open workspace</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
