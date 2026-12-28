import { useState } from 'react'
import { Field, Notice } from '../../components/Form.jsx'
import Seo from '../../components/Seo.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useMyInstitution } from '../../lib/useMyInstitution.js'
import { supabase } from '../../lib/supabase.js'

export default function InstProfile() {
  const { inst, loading, reload } = useMyInstitution()
  if (loading) return <p className="text-muted">Loading…</p>
  return <Form key={inst?.id || 'new'} inst={inst} reload={reload} />
}

function Form({ inst, reload }) {
  const { user } = useAuth()
  const [f, setF] = useState({ name: inst?.name || '', location: inst?.location || '', website: inst?.website || '' })
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const save = async (e) => {
    e.preventDefault(); setBusy(true); setMsg(null)
    const v = { name: f.name.trim(), location: f.location.trim() || null, website: f.website.trim() || null }
    const { error } = inst ? await supabase.from('institutions').update(v).eq('id', inst.id) : await supabase.from('institutions').insert({ ...v, owner_id: user.id })
    setBusy(false)
    if (error) return setMsg({ kind: 'error', text: error.message })
    setMsg({ kind: 'ok', text: 'Institution profile saved.' }); reload()
  }
  return (
    <form onSubmit={save} className="max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
      <Seo title="Institution Profile | SkillBridge" />
      <div className="flex items-center justify-between gap-3"><h1 className="text-2xl font-extrabold tracking-tight">Institution profile</h1>{inst && <StatusBadge status={inst.verification_status} />}</div>
      {inst?.verification_status === 'pending' && <Notice kind="ok">Your institution is waiting for verification. You can invite students once it is verified.</Notice>}
      <Field label="Institution name" id="name" required minLength={2} value={f.name} onChange={set('name')} />
      <Field label="Location" id="loc" placeholder="City, State" value={f.location} onChange={set('location')} />
      <Field label="Website" id="web" type="url" placeholder="https://" value={f.website} onChange={set('website')} />
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      <button className="btn-primary" disabled={busy}>{busy ? 'Saving…' : inst ? 'Save changes' : 'Create institution profile'}</button>
    </form>
  )
}
