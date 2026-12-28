import Seo from '../../components/Seo.jsx'
import { useCallback, useEffect, useState } from 'react'
import { Notice } from '../../components/Form.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { supabase } from '../../lib/supabase.js'
import { formatDate } from '../../data/challenges.js'

export default function OrgApplications() {
  const [rows, setRows] = useState(null)
  const [msg, setMsg] = useState(null)

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('applications')
      .select('id,status,application_message,applied_at,challenges(title),profiles(full_name,college_name,degree,skills)')
      .order('applied_at', { ascending: false })
    if (error) setMsg({ kind: 'error', text: error.message })
    setRows(data || [])
  }, [])
  useEffect(() => { load() }, [load])

  const decide = async (id, status) => {
    setMsg(null)
    const { error } = await supabase.from('applications').update({ status }).eq('id', id)
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }

  return (
    <div className="space-y-4">
      <Seo title="Applications | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Applications</h1>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      {rows === null ? <p className="text-muted">Loading…</p> : rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">No applications yet.</p>
      ) : (
        <ul className="space-y-3">
          {rows.map((a) => (
            <li key={a.id} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-bold">{a.profiles?.full_name || 'Student'}</h2><StatusBadge status={a.status} />
              </div>
              <p className="text-sm text-muted">For: {a.challenges?.title} · applied {formatDate(a.applied_at)}</p>
              <p className="mt-1 text-sm text-slate-700">{[a.profiles?.degree, a.profiles?.college_name].filter(Boolean).join(', ') || 'No college details added'}</p>
              {a.profiles?.skills?.length > 0 && <p className="mt-1 text-sm text-slate-700">Skills: {a.profiles.skills.join(', ')}</p>}
              {a.application_message && <p className="mt-2 whitespace-pre-line rounded-xl bg-canvas p-3 text-sm">{a.application_message}</p>}
              {a.status === 'pending' && (
                <div className="mt-3 flex gap-2">
                  <button className="btn-primary !py-1.5" onClick={() => decide(a.id, 'accepted')}>Accept</button>
                  <button className="btn-outline !py-1.5" onClick={() => decide(a.id, 'rejected')}>Reject</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
