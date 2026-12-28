import Seo from '../../components/Seo.jsx'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Notice } from '../../components/Form.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { supabase } from '../../lib/supabase.js'
import { formatDate } from '../../data/challenges.js'

export default function MyApplications() {
  const { user } = useAuth()
  const [rows, setRows] = useState(null)
  const [msg, setMsg] = useState(null)

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('applications')
      .select('id,status,applied_at,challenges(id,title,category,organizations(name))').eq('student_id', user.id).order('applied_at', { ascending: false })
    if (error) setMsg({ kind: 'error', text: error.message })
    setRows(data || [])
  }, [user.id])
  useEffect(() => { load() }, [load])

  const withdraw = async (id) => {
    const { error } = await supabase.from('applications').update({ status: 'withdrawn' }).eq('id', id)
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }

  return (
    <div className="space-y-4">
      <Seo title="My Applications | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">My applications</h1>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      {rows === null ? <p className="text-muted">Loading…</p> : rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-muted">You have not applied to any challenge yet.</p>
          <Link to="/challenges" className="btn-primary mt-4">Explore challenges</Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {rows.map((a) => (
            <li key={a.id} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-bold">{a.challenges?.title || 'Challenge no longer available'}</h2><StatusBadge status={a.status} />
              </div>
              <p className="text-sm text-muted">{a.challenges?.organizations?.name} · applied {formatDate(a.applied_at)}</p>
              {a.status === 'pending' && <button className="btn-outline mt-3 !py-1.5" onClick={() => withdraw(a.id)}>Withdraw</button>}
              {a.status === 'accepted' && <Link to={`/student/projects/${a.challenges?.id}`} className="btn-primary mt-3 !py-1.5">Open project workspace</Link>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
