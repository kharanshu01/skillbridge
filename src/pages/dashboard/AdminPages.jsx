import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Field, Notice } from '../../components/Form.jsx'
import Seo from '../../components/Seo.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { StatCard, Bars } from '../../components/StatCard.jsx'
import { supabase } from '../../lib/supabase.js'
import { formatDate } from '../../data/challenges.js'

const sum = (o) => Object.values(o || {}).reduce((a, b) => a + Number(b), 0)
const entries = (o, keys) => keys.map((k) => [k, Number(o?.[k] || 0)])

function useAdminStats() {
  const [s, setS] = useState(null)
  const [err, setErr] = useState('')
  useEffect(() => { supabase.rpc('admin_stats').then(({ data, error }) => { if (error) setErr(error.message); setS(data) }) }, [])
  return { s, err }
}

export function AdminOverview() {
  const { s, err } = useAdminStats()
  return (
    <div className="space-y-4">
      <Seo title="Admin Overview | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Admin overview</h1>
      {err && <Notice>{err}</Notice>}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Registered users" value={s && sum(s.users_by_role)} />
        <StatCard label="Organizations awaiting verification" value={s && Number(s.organizations?.pending || 0)} />
        <StatCard label="Institutions awaiting verification" value={s && Number(s.institutions?.pending || 0)} />
        <StatCard label="Open reports" value={s && Number(s.reports?.open || 0)} />
        <StatCard label="Published challenges" value={s && Number(s.challenges?.published || 0)} />
        <StatCard label="Applications" value={s && sum(s.applications)} />
        <StatCard label="Submissions" value={s && sum(s.submissions)} />
        <StatCard label="Verified projects" value={s && Number(s.submissions?.verified || 0)} />
      </div>
      <div className="flex flex-wrap gap-2"><Link to="/admin/verification" className="btn-primary">Verification queue</Link><Link to="/admin/reports" className="btn-outline">Reports</Link></div>
    </div>
  )
}

export function AdminAnalytics() {
  const { s, err } = useAdminStats()
  return (
    <div className="space-y-4">
      <Seo title="Platform Analytics | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Platform analytics</h1>
      {err && <Notice>{err}</Notice>}
      {!s ? <p className="text-muted">Loading…</p> : (
        <div className="grid gap-4 md:grid-cols-2">
          <Bars title="Users by role" data={entries(s.users_by_role, ['student', 'organization', 'institution'])} />
          <Bars title="Organizations" data={entries(s.organizations, ['pending', 'verified', 'rejected', 'suspended'])} />
          <Bars title="Institutions" data={entries(s.institutions, ['pending', 'verified', 'rejected', 'suspended'])} />
          <Bars title="Challenges" data={entries(s.challenges, ['draft', 'published', 'closed', 'removed'])} />
          <Bars title="Applications" data={entries(s.applications, ['pending', 'accepted', 'rejected', 'withdrawn'])} />
          <Bars title="Submissions" data={entries(s.submissions, ['submitted', 'revision_requested', 'reviewed', 'verified'])} />
        </div>
      )}
    </div>
  )
}

export function AdminUsers() {
  const [rows, setRows] = useState(null)
  const [q, setQ] = useState('')
  const [err, setErr] = useState('')
  useEffect(() => { supabase.from('profiles').select('id,full_name,email,role,college_name,created_at').order('created_at', { ascending: false }).limit(500).then(({ data, error }) => { if (error) setErr(error.message); setRows(data || []) }) }, [])
  const list = (rows || []).filter((r) => !q.trim() || `${r.full_name} ${r.email} ${r.role}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div className="space-y-4">
      <Seo title="User Management | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">User management</h1>
      {err && <Notice>{err}</Notice>}
      <Field label="Search users" id="q" placeholder="Name, email or role" value={q} onChange={(e) => setQ(e.target.value)} />
      <p className="text-xs text-muted">Showing the latest 500 accounts. Roles are fixed at registration and cannot be edited from the website. Organizations and institutions are managed under Verification.</p>
      {rows === null ? <p className="text-muted">Loading…</p> : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-canvas text-xs uppercase text-muted"><tr><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Role</th><th className="p-3">College</th><th className="p-3">Joined</th></tr></thead>
            <tbody className="divide-y divide-slate-100">{list.map((r) => <tr key={r.id}><td className="p-3 font-medium">{r.full_name || '-'}</td><td className="p-3">{r.email}</td><td className="p-3 capitalize">{r.role}</td><td className="p-3">{r.college_name || '-'}</td><td className="p-3">{formatDate(r.created_at)}</td></tr>)}</tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function VerifyList({ table, rpc, fields }) {
  const [rows, setRows] = useState(null)
  const [msg, setMsg] = useState(null)
  const load = useCallback(async () => {
    const { data, error } = await supabase.from(table).select(`id,name,website,verification_status,created_at,${fields},profiles(full_name,email)`).order('created_at', { ascending: false })
    if (error) setMsg({ kind: 'error', text: error.message })
    setRows(data || [])
  }, [table, fields])
  useEffect(() => { load() }, [load])
  const set = async (id, status) => {
    setMsg(null)
    const { error } = await supabase.rpc(rpc, { p_id: id, p_status: status })
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }
  if (rows === null) return <p className="text-muted">Loading…</p>
  if (rows.length === 0) return <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">Nothing registered yet.</p>
  return (
    <div className="space-y-3">
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      <ul className="space-y-3">{rows.map((o) => (
        <li key={o.id} className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center gap-2"><h2 className="font-bold">{o.name}</h2><StatusBadge status={o.verification_status} /></div>
          <p className="text-sm text-muted">{[o.organization_type, o.location, o.website].filter(Boolean).join(' · ')}</p>
          {o.description && <p className="mt-1 text-sm text-slate-700">{o.description}</p>}
          <p className="mt-1 text-xs text-muted">Contact: {o.profiles?.full_name} {o.profiles?.email && `(${o.profiles.email})`}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {o.verification_status !== 'verified' && <button className="btn-primary !py-1.5" onClick={() => set(o.id, 'verified')}>Verify</button>}
            {o.verification_status !== 'rejected' && <button className="btn-outline !py-1.5" onClick={() => set(o.id, 'rejected')}>Reject</button>}
            {o.verification_status === 'verified' && <button className="btn-outline !py-1.5 text-rose-700" onClick={() => set(o.id, 'suspended')}>Suspend</button>}
          </div>
        </li>))}</ul>
    </div>
  )
}

export function AdminVerification() {
  const [tab, setTab] = useState('orgs')
  return (
    <div className="space-y-4">
      <Seo title="Verification | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Verification</h1>
      <p className="text-sm text-muted">Check each website and contact before verifying. Verified organizations can publish challenges. Verified institutions can invite students.</p>
      <div className="flex gap-2" role="tablist">
        {[['orgs', 'Organizations'], ['insts', 'Institutions']].map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-full border px-4 py-1.5 text-sm font-medium ${tab === k ? 'border-primary bg-primary text-white' : 'border-slate-300 bg-white'}`}>{l}</button>)}
      </div>
      {tab === 'orgs' ? <VerifyList key="o" table="organizations" rpc="admin_set_org_status" fields="organization_type,description" /> : <VerifyList key="i" table="institutions" rpc="admin_set_institution_status" fields="location" />}
    </div>
  )
}

export function AdminModeration() {
  const [rows, setRows] = useState(null)
  const [msg, setMsg] = useState(null)
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('challenges').select('id,title,status,category,created_at,organizations(name)').order('created_at', { ascending: false }).limit(300)
    if (error) setMsg({ kind: 'error', text: error.message })
    setRows(data || [])
  }, [])
  useEffect(() => { load() }, [load])
  const set = async (id, status) => {
    const { error } = await supabase.from('challenges').update({ status }).eq('id', id)
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }
  return (
    <div className="space-y-4">
      <Seo title="Challenge Moderation | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Challenge moderation</h1>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      {rows === null ? <p className="text-muted">Loading…</p> : rows.length === 0 ? <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">No challenges yet.</p> : (
        <ul className="space-y-3">{rows.map((c) => (
          <li key={c.id} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-2"><h2 className="font-bold">{c.title}</h2><StatusBadge status={c.status} /></div>
            <p className="text-sm text-muted">{c.organizations?.name} · {c.category} · {formatDate(c.created_at)}</p>
            <div className="mt-3 flex gap-2">
              <Link to={`/challenges/${c.id}`} className="btn-outline !py-1.5">View</Link>
              {c.status !== 'removed' ? <button className="btn-outline !py-1.5 text-rose-700" onClick={() => window.confirm('Remove this challenge from the platform?') && set(c.id, 'removed')}>Remove</button> : <button className="btn-primary !py-1.5" onClick={() => set(c.id, 'closed')}>Restore (as closed)</button>}
            </div>
          </li>))}</ul>
      )}
    </div>
  )
}

export function AdminReports() {
  const [rows, setRows] = useState(null)
  const [msg, setMsg] = useState(null)
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('reports').select('id,target_type,target_id,reason,details,status,admin_note,created_at,profiles(full_name,email)').order('created_at', { ascending: false }).limit(300)
    if (error) setMsg({ kind: 'error', text: error.message })
    setRows(data || [])
  }, [])
  useEffect(() => { load() }, [load])
  const save = async (id, status, note) => {
    setMsg(null)
    const { error } = await supabase.from('reports').update({ status, admin_note: note || null }).eq('id', id)
    if (error) setMsg({ kind: 'error', text: error.message }); else { setMsg({ kind: 'ok', text: 'Report updated.' }); load() }
  }
  return (
    <div className="space-y-4">
      <Seo title="Reports and Complaints | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Reports and complaints</h1>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      {rows === null ? <p className="text-muted">Loading…</p> : rows.length === 0 ? <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">No reports.</p> : (
        <ul className="space-y-3">{rows.map((r) => <ReportItem key={r.id} r={r} onSave={save} />)}</ul>
      )}
    </div>
  )
}

function ReportItem({ r, onSave }) {
  const [status, setStatus] = useState(r.status)
  const [note, setNote] = useState(r.admin_note || '')
  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-4 text-sm">
      <div className="flex flex-wrap items-center gap-2"><b>{r.reason}</b><StatusBadge status={r.status === 'open' ? 'pending' : r.status === 'resolved' ? 'accepted' : r.status === 'dismissed' ? 'closed' : 'draft'} /><span className="text-xs text-muted">{r.status} · {formatDate(r.created_at)}</span></div>
      <p className="text-muted">By {r.profiles?.full_name} {r.profiles?.email && `(${r.profiles.email})`} · {r.target_type}{r.target_type === 'challenge' && r.target_id && <> · <Link to={`/challenges/${r.target_id}`} className="font-medium text-primary underline">view challenge</Link></>}</p>
      {r.details && <p className="mt-2 whitespace-pre-line rounded-xl bg-canvas p-3">{r.details}</p>}
      <div className="mt-3 grid gap-2 sm:grid-cols-[160px_1fr_auto]">
        <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-2">{['open', 'reviewing', 'resolved', 'dismissed'].map((s) => <option key={s}>{s}</option>)}</select>
        <input aria-label="Admin note" placeholder="Internal note" value={note} onChange={(e) => setNote(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2" />
        <button className="btn-primary !py-2" onClick={() => onSave(r.id, status, note.trim())}>Save</button>
      </div>
    </li>
  )
}

export function AdminCategories() {
  const [rows, setRows] = useState(null)
  const [name, setName] = useState('')
  const [msg, setMsg] = useState(null)
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('categories').select('name,active').order('name')
    if (error) setMsg({ kind: 'error', text: error.message })
    setRows(data || [])
  }, [])
  useEffect(() => { load() }, [load])
  const add = async (e) => {
    e.preventDefault(); setMsg(null)
    const { error } = await supabase.from('categories').insert({ name: name.trim() })
    if (error) return setMsg({ kind: 'error', text: error.code === '23505' ? 'That category already exists.' : error.message })
    setName(''); load()
  }
  const toggle = async (n, active) => {
    const { error } = await supabase.from('categories').update({ active }).eq('name', n)
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }
  return (
    <div className="max-w-xl space-y-4">
      <Seo title="Categories | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Categories</h1>
      <form onSubmit={add} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        <Field label="New category" id="cat" required minLength={2} maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
        {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
        <button className="btn-primary !py-2">Add category</button>
      </form>
      {rows === null ? <p className="text-muted">Loading…</p> : (
        <ul className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">{rows.map((c) => (
          <li key={c.name} className="flex items-center justify-between p-3 text-sm"><span className={c.active ? '' : 'text-muted line-through'}>{c.name}</span>
            <button className="btn-outline !py-1" onClick={() => toggle(c.name, !c.active)}>{c.active ? 'Hide' : 'Show'}</button></li>))}</ul>
      )}
    </div>
  )
}
