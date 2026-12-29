import Seo from '../../components/Seo.jsx'
import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Paperclip } from 'lucide-react'
import { Field, TextArea, Notice } from '../../components/Form.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import ReviewList from './ReviewList.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { supabase } from '../../lib/supabase.js'
import { checkFile, openFile, fileLabel } from '../../lib/files.js'
import { formatDate } from '../../data/challenges.js'

function SubmissionForm({ challengeId, submission, uid, onSaved }) {
  const [text, setText] = useState(submission?.submission_text || '')
  const [url, setUrl] = useState(submission?.submission_url || '')
  const [file, setFile] = useState(null)
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault(); setMsg(null)
    if (url.trim() && !/^https?:\/\//i.test(url.trim())) return setMsg({ kind: 'error', text: 'The link must start with http:// or https://' })
    if (!text.trim() && !url.trim() && !file && !submission?.file_path) return setMsg({ kind: 'error', text: 'Add a description, a link or a file.' })
    if (file) { const bad = checkFile(file); if (bad) return setMsg({ kind: 'error', text: bad }) }
    setBusy(true)
    let path = submission?.file_path || null
    let uploaded = null
    if (file) {
      uploaded = `${uid}/${challengeId}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`
      const { error } = await supabase.storage.from('submissions').upload(uploaded, file)
      if (error) { setBusy(false); return setMsg({ kind: 'error', text: 'Upload failed: ' + error.message }) }
      path = uploaded
    }
    const values = { submission_text: text.trim() || null, submission_url: url.trim() || null, file_path: path }
    const { error } = submission
      ? await supabase.from('submissions').update({ ...values, status: 'submitted' }).eq('id', submission.id)
      : await supabase.from('submissions').insert({ ...values, challenge_id: challengeId, student_id: uid })
    if (error) {
      if (uploaded) await supabase.storage.from('submissions').remove([uploaded])
      setBusy(false)
      return setMsg({ kind: 'error', text: 'Could not save your submission: ' + error.message })
    }
    if (uploaded && submission?.file_path) await supabase.storage.from('submissions').remove([submission.file_path])
    setBusy(false)
    onSaved()
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <TextArea label="Describe your work" id="stext" maxLength={10000} value={text} onChange={(e) => setText(e.target.value)} />
      <Field label="Project link (optional)" id="surl" type="url" placeholder="https://github.com/… or a Drive link" value={url} onChange={(e) => setUrl(e.target.value)} />
      <div>
        <label htmlFor="sfile" className="mb-1 block text-sm font-medium">Upload a file (optional, max 10 MB)</label>
        <input id="sfile" type="file" onChange={(e) => setFile(e.target.files[0] || null)} className="block w-full text-sm" />
        {submission?.file_path && !file && <p className="mt-1 text-xs text-muted">Current file: {fileLabel(submission.file_path)} (choosing a new file replaces it)</p>}
      </div>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      <button className="btn-primary" disabled={busy}>{busy ? 'Submitting…' : submission ? 'Resubmit for review' : 'Submit for review'}</button>
    </form>
  )
}

export default function Workspace() {
  const { challengeId } = useParams()
  const { user } = useAuth()
  const [d, setD] = useState({ loading: true })
  const [msg, setMsg] = useState(null)

  const load = useCallback(async () => {
    const [c, s, t, a] = await Promise.all([
      supabase.from('challenges').select('*, organizations(name)').eq('id', challengeId).maybeSingle(),
      supabase.from('submissions').select('*, reviews(*)').eq('challenge_id', challengeId).eq('student_id', user.id).maybeSingle(),
      supabase.from('task_progress').select('item_index,done').eq('challenge_id', challengeId).eq('student_id', user.id),
      supabase.from('applications').select('status').eq('challenge_id', challengeId).eq('student_id', user.id).maybeSingle(),
    ])
    setD({ loading: false, challenge: c.data, submission: s.data, progress: t.data || [], accepted: a.data?.status === 'accepted', error: c.error?.message || s.error?.message || t.error?.message })
  }, [challengeId, user.id])
  useEffect(() => { load() }, [load])

  const toggle = async (i, done) => {
    setMsg(null)
    const { error } = await supabase.from('task_progress').upsert({ student_id: user.id, challenge_id: challengeId, item_index: i, done }, { onConflict: 'student_id,challenge_id,item_index' })
    if (error) return setMsg({ kind: 'error', text: 'Could not save progress: ' + error.message })
    setD((x) => ({ ...x, progress: [...x.progress.filter((p) => p.item_index !== i), { item_index: i, done }] }))
  }

  if (d.loading) return <p className="text-muted">Loading…</p>
  if (!d.challenge || !d.accepted) {
    return <Notice>This workspace is only available after an organization accepts your application. <Link to="/student/projects" className="font-semibold underline">Back to projects</Link></Notice>
  }
  const c = d.challenge, s = d.submission
  const items = c.deliverables || []
  const doneSet = new Set(d.progress.filter((p) => p.done).map((p) => p.item_index))
  const pct = items.length ? Math.round((doneSet.size / items.length) * 100) : 0
  const daysLeft = c.deadline ? Math.ceil((new Date(c.deadline) - new Date()) / 86400000) : null
  const editable = !s || s.status === 'revision_requested'

  return (
    <div className="max-w-3xl space-y-5">
      <Seo title={`${c.title} | Workspace`} />
      <Link to="/student/projects" className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink"><ArrowLeft size={16} /> Active projects</Link>
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">{c.title}</h1>
        <p className="text-sm text-muted">{c.organizations?.name}</p>
        {c.deadline && (
          <p className={`mt-1 text-sm font-medium ${daysLeft < 0 ? 'text-rose-700' : daysLeft <= 3 ? 'text-amber-700' : 'text-slate-700'}`}>
            Deadline {formatDate(c.deadline)} · {daysLeft < 0 ? `${-daysLeft} day(s) overdue` : `${daysLeft} day(s) left`}
          </p>
        )}
      </div>
      {d.error && <Notice>{d.error}</Notice>}

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">Overview</h2>
        <p className="mt-2 whitespace-pre-line text-sm text-slate-700">{c.description}</p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between"><h2 className="font-bold">Task checklist</h2><span className="text-sm text-muted">{pct}% done</span></div>
        <div className="mt-2 h-2 rounded-full bg-slate-200" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><div className="h-2 rounded-full bg-primary" style={{ width: `${pct}%` }} /></div>
        {items.length === 0 ? <p className="mt-3 text-sm text-muted">This challenge has no listed deliverables.</p> : (
          <ul className="mt-3 space-y-2">
            {items.map((it, i) => (
              <li key={i}><label className="flex cursor-pointer items-start gap-2 text-sm">
                <input type="checkbox" className="mt-0.5" checked={doneSet.has(i)} onChange={(e) => toggle(i, e.target.checked)} />
                <span className={doneSet.has(i) ? 'text-muted line-through' : ''}>{it}</span>
              </label></li>
            ))}
          </ul>
        )}
        {msg && <div className="mt-3"><Notice kind={msg.kind}>{msg.text}</Notice></div>}
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2"><h2 className="font-bold">Your submission</h2>{s && <StatusBadge status={s.status === 'revision_requested' ? 'pending' : s.status} />}{s && <span className="text-xs text-muted">{s.status.replace('_', ' ')}</span>}</div>
        {s?.status === 'verified' && <Link to={`/certificate/${s.id}`} className="btn-primary">Download certificate</Link>}
        {s?.status === 'revision_requested' && <Notice kind="ok">The reviewer asked for changes. Read the feedback below, update your work and resubmit.</Notice>}
        {editable ? (
          <SubmissionForm key={s?.id || 'new'} challengeId={challengeId} submission={s} uid={user.id} onSaved={load} />
        ) : (
          <div className="space-y-2 text-sm">
            {s.submission_text && <p className="whitespace-pre-line">{s.submission_text}</p>}
            {s.submission_url && <p><a href={s.submission_url} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">{s.submission_url}</a></p>}
            {s.file_path && <button className="inline-flex items-center gap-1 font-medium text-primary underline" onClick={() => openFile(s.file_path)}><Paperclip size={14} />{fileLabel(s.file_path)}</button>}
            <p className="text-xs text-muted">Submitted {formatDate(s.submitted_at)}. {s.status === 'submitted' ? 'Waiting for review.' : ''}</p>
          </div>
        )}
      </section>

      {s?.reviews?.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold">Reviewer feedback</h2>
          <ReviewList reviews={s.reviews} />
        </section>
      )}
    </div>
  )
}
