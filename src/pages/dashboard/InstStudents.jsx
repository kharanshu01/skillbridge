import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Field, Notice } from '../../components/Form.jsx'
import Seo from '../../components/Seo.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useMyInstitution } from '../../lib/useMyInstitution.js'
import { supabase } from '../../lib/supabase.js'

export default function InstStudents() {
  const { inst, loading } = useMyInstitution()
  const [rows, setRows] = useState(null)
  const [mentors, setMentors] = useState([])
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState(null)

  const load = useCallback(async () => {
    const [m, t] = await Promise.all([
      supabase.from('institution_memberships').select('id,status,invited_email,mentor_id,profiles(full_name,degree,department,graduation_year),institution_mentors(name)').eq('institution_id', inst.id).neq('status', 'removed').order('created_at', { ascending: false }),
      supabase.from('institution_mentors').select('id,name').eq('institution_id', inst.id).order('name'),
    ])
    if (m.error) setMsg({ kind: 'error', text: m.error.message })
    setRows(m.data || []); setMentors(t.data || [])
  }, [inst])
  useEffect(() => { if (inst) load() }, [inst, load])

  if (loading) return <p className="text-muted">Loading…</p>
  if (!inst) return <Notice kind="ok">Create your <Link to="/institution/profile" className="font-semibold underline">institution profile</Link> first.</Notice>

  const invite = async (e) => {
    e.preventDefault(); setMsg(null)
    const { data, error } = await supabase.rpc('invite_student_by_email', { p_institution: inst.id, p_email: email })
    if (error) return setMsg({ kind: 'error', text: error.message.includes('not allowed') ? 'Your institution must be verified before you can invite students.' : error.message })
    setMsg({ kind: 'ok', text: data }); setEmail(''); load()
  }
  const assign = async (id, mentor) => {
    const { error } = await supabase.rpc('assign_mentor', { p_membership: id, p_mentor: mentor || null })
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }
  const remove = async (id) => {
    if (!window.confirm('Remove this student from your institution?')) return
    const { error } = await supabase.from('institution_memberships').update({ status: 'removed' }).eq('id', id)
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }

  return (
    <div className="space-y-5">
      <Seo title="Student Management | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Student management</h1>
      <form onSubmit={invite} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">Invite a student</h2>
        <Field label="Student's registered email" id="inv" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} hint="The student must already have a SkillBridge account and must accept your invitation." />
        {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
        <button className="btn-primary !py-2" disabled={inst.verification_status !== 'verified'}>Send invitation</button>
        {inst.verification_status !== 'verified' && <p className="text-xs text-muted">Available after your institution is verified.</p>}
      </form>
      {rows === null ? <p className="text-muted">Loading…</p> : rows.length === 0 ? <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">No students yet.</p> : (
        <ul className="space-y-3">{rows.map((r) => (
          <li key={r.id} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-2"><h2 className="font-bold">{r.profiles?.full_name || r.invited_email || 'Invited student'}</h2><StatusBadge status={r.status === 'invited' ? 'pending' : r.status === 'active' ? 'accepted' : 'rejected'} /><span className="text-xs text-muted">{r.status}</span></div>
            {r.profiles && <p className="text-sm text-muted">{[r.profiles.degree, r.profiles.department, r.profiles.graduation_year].filter(Boolean).join(' · ')}</p>}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {r.status === 'active' && (<label className="flex items-center gap-2 text-sm">Mentor
                <select value={r.mentor_id || ''} onChange={(e) => assign(r.id, e.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm">
                  <option value="">Not assigned</option>{mentors.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select></label>)}
              <button className="btn-outline !py-1.5 text-rose-700" onClick={() => remove(r.id)}>Remove</button>
            </div>
          </li>))}</ul>
      )}
    </div>
  )
}
