import { useState } from 'react'
import { Field, Notice } from '../../components/Form.jsx'
import Seo from '../../components/Seo.jsx'
import Avatar from '../../components/Avatar.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { supabase } from '../../lib/supabase.js'

const toList = (t) => t.split(',').map((s) => s.trim()).filter(Boolean)

export default function StudentProfile() {
  const { profile, refreshProfile } = useAuth()
  const [f, setF] = useState({
    full_name: profile.full_name || '', college_name: profile.college_name || '', degree: profile.degree || '', department: profile.department || '',
    graduation_year: profile.graduation_year || '', skills: (profile.skills || []).join(', '), interests: (profile.interests || []).join(', '), bio: profile.bio || '',
  })
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const save = async (e) => {
    e.preventDefault(); setBusy(true); setMsg(null)
    const { error } = await supabase.from('profiles').update({
      full_name: f.full_name.trim(), college_name: f.college_name.trim() || null, degree: f.degree.trim() || null, department: f.department.trim() || null,
      graduation_year: f.graduation_year ? Number(f.graduation_year) : null, skills: toList(f.skills), interests: toList(f.interests), bio: f.bio.trim() || null,
    }).eq('id', profile.id)
    setBusy(false)
    if (error) return setMsg({ kind: 'error', text: error.message })
    await refreshProfile(); setMsg({ kind: 'ok', text: 'Profile saved.' })
  }

  const onAvatar = async (e) => {
    const file = e.target.files[0]; if (!file) return
    setMsg(null)
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) return setMsg({ kind: 'error', text: 'Use a PNG, JPG or WebP image.' })
    if (file.size > 2 * 1024 * 1024) return setMsg({ kind: 'error', text: 'Image must be under 2 MB.' })
    const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg'
    const path = `${profile.id}/avatar-${Date.now()}.${ext}`
    const up = await supabase.storage.from('avatars').upload(path, file)
    if (up.error) return setMsg({ kind: 'error', text: 'Upload failed: ' + up.error.message })
    const { data } = supabase.storage.from('avatars').getPublicUrl(path)
    const { error } = await supabase.from('profiles').update({ avatar_url: data.publicUrl }).eq('id', profile.id)
    if (error) return setMsg({ kind: 'error', text: error.message })
    await refreshProfile(); setMsg({ kind: 'ok', text: 'Profile photo updated.' })
  }

  return (
    <form onSubmit={save} className="max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
      <Seo title="My Profile | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">My profile</h1>
      <div className="flex items-center gap-4">
        <Avatar url={profile.avatar_url} name={profile.full_name} size={64} />
        <div><label htmlFor="avatar" className="btn-outline cursor-pointer !py-1.5">Change photo</label>
          <input id="avatar" type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={onAvatar} />
          <p className="mt-1 text-xs text-muted">PNG, JPG or WebP, up to 2 MB.</p></div>
      </div>
      <Field label="Full name" id="full_name" required value={f.full_name} onChange={set('full_name')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="College" id="college" value={f.college_name} onChange={set('college_name')} />
        <Field label="Degree" id="degree" placeholder="B.Tech, BCA, BBA…" value={f.degree} onChange={set('degree')} />
        <Field label="Department" id="dept" value={f.department} onChange={set('department')} />
        <Field label="Graduation year" id="year" type="number" min="2000" max="2100" value={f.graduation_year} onChange={set('graduation_year')} />
      </div>
      <Field label="Skills" id="skills" hint="Separate with commas, e.g. Python, Excel, Research" value={f.skills} onChange={set('skills')} />
      <Field label="Interests" id="interests" hint="Separate with commas" value={f.interests} onChange={set('interests')} />
      <div>
        <label htmlFor="bio" className="mb-1 block text-sm font-medium">About you</label>
        <textarea id="bio" rows={4} maxLength={600} value={f.bio} onChange={set('bio')} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
      </div>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      <button className="btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</button>
    </form>
  )
}
