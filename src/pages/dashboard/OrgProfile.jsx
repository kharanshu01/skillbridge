import Seo from '../../components/Seo.jsx'
import { useState } from 'react'
import { Field, TextArea, Select, Notice } from '../../components/Form.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useMyOrg } from '../../lib/useMyOrg.js'
import { supabase } from '../../lib/supabase.js'

const TYPES = ['Company', 'Startup', 'NGO / Non-profit', 'Government', 'Educational', 'Other']

export default function OrgProfile() {
  const { org, loading, reload } = useMyOrg()
  if (loading) return <p className="text-muted">Loading…</p>
  return <OrgForm key={org?.id || 'new'} org={org} reload={reload} />
}

function OrgForm({ org, reload }) {
  const { user } = useAuth()
  const [f, setF] = useState({ name: org?.name || '', organization_type: org?.organization_type || TYPES[0], website: org?.website || '', description: org?.description || '' })
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const save = async (e) => {
    e.preventDefault(); setBusy(true); setMsg(null)
    const values = { name: f.name.trim(), organization_type: f.organization_type, website: f.website.trim() || null, description: f.description.trim() || null }
    const { error } = org
      ? await supabase.from('organizations').update(values).eq('id', org.id)
      : await supabase.from('organizations').insert({ ...values, owner_id: user.id })
    setBusy(false)
    if (error) return setMsg({ kind: 'error', text: error.message })
    setMsg({ kind: 'ok', text: 'Organization profile saved.' })
    reload()
  }

  return (
    <form onSubmit={save} className="max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
      <Seo title="Organization Profile | SkillBridge" />
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight">Organization profile</h1>
        {org && <StatusBadge status={org.verification_status} />}
      </div>
      {org?.verification_status === 'pending' && <Notice kind="ok">Your organization is waiting for admin verification. You can save drafts now and publish once verified.</Notice>}
      <Field label="Organization name" id="name" required minLength={2} value={f.name} onChange={set('name')} />
      <Select label="Type" id="type" options={TYPES} value={f.organization_type} onChange={set('organization_type')} />
      <Field label="Website" id="web" type="url" placeholder="https://" value={f.website} onChange={set('website')} />
      <TextArea label="About your organization" id="desc" value={f.description} onChange={set('description')} />
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      <button className="btn-primary" disabled={busy}>{busy ? 'Saving…' : org ? 'Save changes' : 'Create organization profile'}</button>
    </form>
  )
}
