import Seo from '../../components/Seo.jsx'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Notice } from '../../components/Form.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useMyOrg } from '../../lib/useMyOrg.js'
import { supabase } from '../../lib/supabase.js'
import { formatDate } from '../../data/challenges.js'

export default function ManageChallenges() {
  const { org, loading } = useMyOrg()
  const [rows, setRows] = useState(null)
  const [msg, setMsg] = useState(null)

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('challenges').select('id,title,category,difficulty,status,deadline').eq('organization_id', org.id).order('created_at', { ascending: false })
    if (error) setMsg({ kind: 'error', text: error.message })
    setRows(data || [])
  }, [org])
  useEffect(() => { if (org) load() }, [org, load])

  const setStatus = async (id, status) => {
    setMsg(null)
    const { error } = await supabase.from('challenges').update({ status }).eq('id', id)
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }
  const remove = async (id) => {
    if (!window.confirm('Delete this draft?')) return
    const { error } = await supabase.from('challenges').delete().eq('id', id)
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }

  if (loading) return <p className="text-muted">Loading…</p>
  if (!org) return <Notice kind="ok">Create your <Link to="/organization/profile" className="font-semibold underline">organization profile</Link> first.</Notice>
  const verified = org.verification_status === 'verified'

  return (
    <div className="space-y-4">
      <Seo title="Manage Challenges | SkillBridge" />
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight">Manage challenges</h1>
        <Link to="/organization/challenges/new" className="btn-primary">New challenge</Link>
      </div>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      {rows === null ? <p className="text-muted">Loading…</p> : rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">No challenges yet. Create your first one.</p>
      ) : (
        <ul className="space-y-3">
          {rows.map((r) => (
            <li key={r.id} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-bold">{r.title}</h2><StatusBadge status={r.status} />
              </div>
              <p className="mt-1 text-sm text-muted">{r.category} · {r.difficulty}{r.deadline ? ` · due ${formatDate(r.deadline)}` : ''}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {r.status !== 'removed' && <Link to={`/organization/challenges/${r.id}/edit`} className="btn-outline !py-1.5">Edit</Link>}
                {r.status === 'published' && <Link to={`/challenges/${r.id}`} className="btn-outline !py-1.5">View public page</Link>}
                {['draft', 'closed'].includes(r.status) && <button className="btn-primary !py-1.5" disabled={!verified} onClick={() => setStatus(r.id, 'published')}>Publish</button>}
                {r.status === 'published' && <button className="btn-outline !py-1.5" onClick={() => setStatus(r.id, 'closed')}>Close</button>}
                {r.status === 'draft' && <button className="btn-outline !py-1.5 text-rose-700" onClick={() => remove(r.id)}>Delete</button>}
                {r.status === 'removed' && <span className="text-sm text-rose-700">Removed by moderators.</span>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
