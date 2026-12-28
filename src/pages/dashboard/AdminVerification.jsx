import { useCallback, useEffect, useState } from 'react'
import { Notice } from '../../components/Form.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { supabase } from '../../lib/supabase.js'

export default function AdminVerification() {
  const [rows, setRows] = useState(null)
  const [msg, setMsg] = useState(null)

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('organizations').select('id,name,organization_type,website,description,verification_status').order('created_at', { ascending: false })
    if (error) setMsg({ kind: 'error', text: error.message })
    setRows(data || [])
  }, [])
  useEffect(() => { load() }, [load])

  const setStatus = async (id, status) => {
    setMsg(null)
    const { error } = await supabase.rpc('admin_set_org_status', { p_id: id, p_status: status })
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }

  return (
    <div className="space-y-4">
      <title>Organization Verification | SkillBridge</title>
      <h1 className="text-2xl font-extrabold tracking-tight">Organization verification</h1>
      <p className="text-sm text-muted">Check each organization's website and details before verifying. Verified organizations can publish challenges.</p>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      {rows === null ? <p className="text-muted">Loading…</p> : rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">No organizations have registered yet.</p>
      ) : (
        <ul className="space-y-3">
          {rows.map((o) => (
            <li key={o.id} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center gap-2"><h2 className="font-bold">{o.name}</h2><StatusBadge status={o.verification_status} /></div>
              <p className="text-sm text-muted">{o.organization_type}{o.website ? ` · ${o.website}` : ''}</p>
              {o.description && <p className="mt-1 text-sm text-slate-700">{o.description}</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                {o.verification_status !== 'verified' && <button className="btn-primary !py-1.5" onClick={() => setStatus(o.id, 'verified')}>Verify</button>}
                {o.verification_status !== 'rejected' && <button className="btn-outline !py-1.5" onClick={() => setStatus(o.id, 'rejected')}>Reject</button>}
                {o.verification_status === 'verified' && <button className="btn-outline !py-1.5 text-rose-700" onClick={() => setStatus(o.id, 'suspended')}>Suspend</button>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
