import Seo from '../../components/Seo.jsx'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Field, TextArea, Select, Notice } from '../../components/Form.jsx'
import { useMyOrg } from '../../lib/useMyOrg.js'
import { supabase } from '../../lib/supabase.js'
import { CATEGORIES, DIFFICULTIES } from '../../data/challenges.js'
import { useCategories } from '../../lib/useCategories.js'

const lines = (t) => t.split('\n').map((x) => x.trim()).filter(Boolean)

export default function ChallengeForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { org, loading } = useMyOrg()
  const cats = useCategories()
  const [f, setF] = useState({ title: '', summary: '', description: '', category: CATEGORIES[0], difficulty: DIFFICULTIES[0], requirements: '', deliverables: '', skills: '', deadline: '' })
  const [status, setStatus] = useState('draft')
  const [ready, setReady] = useState(!id)
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  useEffect(() => {
    if (!id) return
    supabase.from('challenges').select('*').eq('id', id).maybeSingle().then(({ data }) => {
      if (data) {
        setF({ title: data.title, summary: data.summary || '', description: data.description, category: data.category, difficulty: data.difficulty,
          requirements: (data.requirements || []).join('\n'), deliverables: (data.deliverables || []).join('\n'), skills: (data.skills || []).join(', '),
          deadline: data.deadline ? data.deadline.slice(0, 10) : '' })
        setStatus(data.status)
      } else setMsg({ kind: 'error', text: 'Challenge not found.' })
      setReady(true)
    })
  }, [id])

  if (loading || !ready) return <p className="text-muted">Loading…</p>
  if (!org) return <Notice kind="ok">Create your <Link to="/organization/profile" className="font-semibold underline">organization profile</Link> before adding challenges.</Notice>

  const verified = org.verification_status === 'verified'
  const save = async (newStatus) => {
    setMsg(null)
    if (f.title.trim().length < 5) return setMsg({ kind: 'error', text: 'Title must be at least 5 characters.' })
    if (!f.description.trim()) return setMsg({ kind: 'error', text: 'Please add a description.' })
    setBusy(true)
    const values = {
      title: f.title.trim(), summary: f.summary.trim() || null, description: f.description.trim(), category: f.category, difficulty: f.difficulty,
      requirements: lines(f.requirements), deliverables: lines(f.deliverables), skills: f.skills.split(',').map((s) => s.trim()).filter(Boolean),
      deadline: f.deadline ? new Date(f.deadline + 'T23:59:00').toISOString() : null, status: newStatus,
    }
    const { error } = id
      ? await supabase.from('challenges').update(values).eq('id', id)
      : await supabase.from('challenges').insert({ ...values, organization_id: org.id })
    setBusy(false)
    if (error) return setMsg({ kind: 'error', text: error.message })
    navigate('/organization/challenges')
  }

  return (
    <form onSubmit={(e) => e.preventDefault()} className="max-w-3xl space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
      <Seo title={(id ? 'Edit challenge' : 'Create challenge') + ' | SkillBridge'} />
      <h1 className="text-2xl font-extrabold tracking-tight">{id ? 'Edit challenge' : 'Create a challenge'}</h1>
      {!verified && <Notice kind="ok">Your organization is not verified yet, so you can save drafts but not publish.</Notice>}
      <Field label="Title" id="title" required maxLength={150} value={f.title} onChange={set('title')} />
      <Field label="Short summary" id="summary" maxLength={200} hint="One or two lines shown on the challenge card." value={f.summary} onChange={set('summary')} />
      <TextArea label="Full description" id="desc" rows={6} required value={f.description} onChange={set('description')} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Select label="Category" id="cat" options={cats} value={f.category} onChange={set('category')} />
        <Select label="Difficulty" id="diff" options={DIFFICULTIES} value={f.difficulty} onChange={set('difficulty')} />
        <Field label="Deadline" id="deadline" type="date" value={f.deadline} onChange={set('deadline')} />
      </div>
      <TextArea label="Eligibility requirements" id="req" hint="One per line." value={f.requirements} onChange={set('requirements')} />
      <TextArea label="Deliverables" id="del" hint="One per line. What must the student submit?" value={f.deliverables} onChange={set('deliverables')} />
      <Field label="Skills demonstrated" id="skills" hint="Separate with commas." value={f.skills} onChange={set('skills')} />
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      <div className="flex flex-wrap gap-2">
        {id
          ? <button type="button" className="btn-primary" disabled={busy} onClick={() => save(status)}>Save changes</button>
          : <button type="button" className="btn-outline" disabled={busy} onClick={() => save('draft')}>Save as draft</button>}
        {status !== 'published' && <button type="button" className="btn-primary" disabled={busy || !verified} onClick={() => save('published')}>Publish</button>}
      </div>
    </form>
  )
}
