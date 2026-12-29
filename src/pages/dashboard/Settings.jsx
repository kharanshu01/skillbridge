import { useEffect, useState, useCallback } from 'react'
import { Field, Notice } from '../../components/Form.jsx'
import Seo from '../../components/Seo.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { supabase } from '../../lib/supabase.js'
import { SITE, mailtoLink } from '../../config/site.js'

function Invitations({ uid }) {
  const [rows, setRows] = useState(null)
  const [msg, setMsg] = useState(null)
  const load = useCallback(async () => {
    const { data } = await supabase.from('institution_memberships').select('id,status,institutions(name,location)').eq('student_id', uid).in('status', ['invited', 'active'])
    setRows(data || [])
  }, [uid])
  useEffect(() => { load() }, [load])
  const act = async (id, status) => {
    setMsg(null)
    const { error } = await supabase.from('institution_memberships').update({ status }).eq('id', id)
    if (error) setMsg({ kind: 'error', text: error.message }); else load()
  }
  return (
    <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="font-bold">College invitations</h2>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      {rows === null ? <p className="text-sm text-muted">Loading…</p> : rows.length === 0 ? <p className="text-sm text-muted">No invitations. If your college invites you, it will appear here.</p> : (
        <ul className="space-y-3">{rows.map((m) => (
          <li key={m.id} className="rounded-xl border border-slate-200 p-3 text-sm">
            <div className="flex items-center gap-2"><b>{m.institutions?.name || 'Institution'}</b><StatusBadge status={m.status === 'invited' ? 'pending' : 'accepted'} /><span className="text-muted">{m.status}</span></div>
            {m.status === 'invited' ? (<>
              <p className="mt-1 text-xs text-muted">If you accept, this institution can see your profile, applications and submissions. You can leave at any time.</p>
              <div className="mt-2 flex gap-2"><button className="btn-primary !py-1.5" onClick={() => act(m.id, 'active')}>Accept</button><button className="btn-outline !py-1.5" onClick={() => act(m.id, 'declined')}>Decline</button></div>
            </>) : <button className="btn-outline mt-2 !py-1.5" onClick={() => act(m.id, 'removed')}>Leave this institution</button>}
          </li>))}</ul>
      )}
    </section>
  )
}

function Notifications({ profile, refresh }) {
  const [on, setOn] = useState(profile.notify_email !== false)
  const [msg, setMsg] = useState(null)
  const change = async (e) => {
    const v = e.target.checked
    setOn(v); setMsg(null)
    const { error } = await supabase.from('profiles').update({ notify_email: v }).eq('id', profile.id)
    if (error) { setOn(!v); setMsg({ kind: 'error', text: error.message }); return }
    await refresh(); setMsg({ kind: 'ok', text: v ? 'Email notifications are on.' : 'Email notifications are off.' })
  }
  return (
    <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="font-bold">Email notifications</h2>
      <label className="flex cursor-pointer items-start gap-3 text-sm"><input type="checkbox" className="mt-1" checked={on} onChange={change} />
        <span>Email me about applications, submissions, reviews and report updates.</span></label>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
    </section>
  )
}

export default function Settings() {
  const { profile, user, refreshProfile, signOut } = useAuth()
  const [name, setName] = useState(profile.full_name || '')
  const [pw, setPw] = useState('')
  const [m1, setM1] = useState(null)
  const [m2, setM2] = useState(null)

  const saveName = async (e) => {
    e.preventDefault(); setM1(null)
    const { error } = await supabase.from('profiles').update({ full_name: name.trim() }).eq('id', profile.id)
    if (error) return setM1({ kind: 'error', text: error.message })
    await refreshProfile(); setM1({ kind: 'ok', text: 'Name updated.' })
  }
  const savePw = async (e) => {
    e.preventDefault(); setM2(null)
    if (pw.length < 8) return setM2({ kind: 'error', text: 'Password must be at least 8 characters.' })
    const { error } = await supabase.auth.updateUser({ password: pw })
    if (error) return setM2({ kind: 'error', text: error.message })
    setPw(''); setM2({ kind: 'ok', text: 'Password changed.' })
  }

  return (
    <div className="max-w-2xl space-y-5">
      <Seo title="Account Settings | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Account settings</h1>
      <form onSubmit={saveName} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">Account</h2>
        <p className="text-sm text-muted">Email: <b className="text-ink">{user.email}</b> · Role: <b className="capitalize text-ink">{profile.role}</b></p>
        <Field label={profile.role === 'student' ? 'Full name' : 'Contact person'} id="name" required value={name} onChange={(e) => setName(e.target.value)} />
        {m1 && <Notice kind={m1.kind}>{m1.text}</Notice>}
        <button className="btn-primary !py-2">Save</button>
      </form>
      <Notifications profile={profile} refresh={refreshProfile} />
      <form onSubmit={savePw} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">Change password</h2>
        <Field label="New password" id="pw" type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} hint="At least 8 characters." />
        {m2 && <Notice kind={m2.kind}>{m2.text}</Notice>}
        <button className="btn-primary !py-2">Update password</button>
      </form>
      {profile.role === 'student' && <Invitations uid={user.id} />}
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">Session and data</h2>
        <div className="flex flex-wrap gap-2">
          <button onClick={signOut} className="btn-outline !py-2">Log out</button>
          <a href={mailtoLink('Account deletion request', `Please delete my SkillBridge account.\nRegistered email: ${user.email}`)} className="btn-outline !py-2 text-rose-700">Request account deletion</a>
        </div>
        <p className="text-xs text-muted">Deletion requests are handled by {SITE.company} at {SITE.email}.</p>
      </section>
    </div>
  )
}
