import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Field, Notice } from '../../components/Form.jsx'
import Seo from '../../components/Seo.jsx'
import { useMyInstitution } from '../../lib/useMyInstitution.js'
import { supabase } from '../../lib/supabase.js'

export default function InstMentors() {
  const { inst, loading } = useMyInstitution()
  const [rows, setRows] = useState(null)
  const [f, setF] = useState({ name: '', email: '', department: '' })
  const [msg, setMsg] = useState(null)
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('institution_mentors').select('*').eq('institution_id', inst.id).order('name')
    if (error) setMsg({ kind: 'error', text: error.message })
    setRows(data || [])
  }, [inst])
  useEffect(() => { if (inst) load() }, [inst, load])

  if (loading) return <p className="text-muted">Loading…</p>
  if (!inst) return <Notice kind="ok">Create your <Link to="/institution/profile" className="font-semibold underline">institution profile</Link> first.</Notice>

  const add = async (e) => {
    e.preventDefault(); setMsg(null)
    const { error } = await supabase.from('institution_mentors').insert({ institution_id: inst.id, name: f.name.trim(), email: f.email.trim() || null, department: f.department.trim() || null })
    if (error) return setMsg({ kind: 'error', text: error.message })
    setF({ name: '', email: '', department: '' }); load()
  }
  const del = async (id) => {
    if (!window.confirm('Delete this mentor? Students assigned to them become unassigned.')) return
    const { error } = await supabase.from('institution_mentors').delete().eq('id', id)
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }
  return (
    <div className="space-y-5">
      <Seo title="Mentor Management | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Mentor management</h1>
      <form onSubmit={add} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">Add a mentor</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Name" id="mn" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <Field label="Email" id="me" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <Field label="Department" id="md" value={f.department} onChange={(e) => setF({ ...f, department: e.target.value })} />
        </div>
        {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
        <button className="btn-primary !py-2">Add mentor</button>
      </form>
      {rows === null ? <p className="text-muted">Loading…</p> : rows.length === 0 ? <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">No mentors added yet. Assign them to students from Student Management.</p> : (
        <ul className="space-y-2">{rows.map((m) => (
          <li key={m.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <div><p className="font-semibold">{m.name}</p><p className="text-sm text-muted">{[m.department, m.email].filter(Boolean).join(' · ')}</p></div>
            <button className="btn-outline !py-1.5 text-rose-700" onClick={() => del(m.id)}>Delete</button>
          </li>))}</ul>
      )}
    </div>
  )
}
