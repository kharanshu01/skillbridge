import Seo from '../../components/Seo.jsx'
import { useCallback, useEffect, useState } from 'react'
import { Paperclip } from 'lucide-react'
import { Field, TextArea, Select, Notice } from '../../components/Form.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import ReviewList from './ReviewList.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { supabase } from '../../lib/supabase.js'
import { openFile, fileLabel } from '../../lib/files.js'
import { RUBRIC, DECISIONS } from '../../data/rubric.js'
import { formatDate } from '../../data/challenges.js'

function ReviewForm({ submissionId, onDone }) {
  const { user } = useAuth()
  const [scores, setScores] = useState(Object.fromEntries(RUBRIC.map(([k]) => [k, ''])))
  const [feedback, setFeedback] = useState('')
  const [decision, setDecision] = useState(Object.keys(DECISIONS)[0])
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)
  const total = RUBRIC.reduce((n, [k]) => n + (Number(scores[k]) || 0), 0)

  const submit = async (e) => {
    e.preventDefault(); setMsg(null)
    for (const [k, l] of RUBRIC) {
      const v = Number(scores[k])
      if (scores[k] === '' || !Number.isInteger(v) || v < 0 || v > 25) return setMsg({ kind: 'error', text: `${l}: enter a whole number from 0 to 25.` })
    }
    if (!feedback.trim()) return setMsg({ kind: 'error', text: 'Written feedback is required.' })
    setBusy(true)
    const rubric = Object.fromEntries(RUBRIC.map(([k]) => [k, Number(scores[k])]))
    const { error } = await supabase.from('reviews').insert({ submission_id: submissionId, reviewer_id: user.id, score: total, rubric, feedback: feedback.trim(), verification_status: DECISIONS[decision] })
    setBusy(false)
    if (error) return setMsg({ kind: 'error', text: error.message })
    onDone()
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl border border-slate-200 bg-canvas p-4">
      <h3 className="font-semibold">Evaluate this submission</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {RUBRIC.map(([k, l]) => <Field key={k} label={`${l} (0 to 25)`} id={`${submissionId}-${k}`} type="number" min="0" max="25" step="1" value={scores[k]} onChange={(e) => setScores({ ...scores, [k]: e.target.value })} />)}
      </div>
      <p className="text-sm">Total score: <b>{total}/100</b></p>
      <TextArea label="Written feedback" id={`${submissionId}-fb`} value={feedback} onChange={(e) => setFeedback(e.target.value)} />
      <Select label="Decision" id={`${submissionId}-dec`} options={Object.keys(DECISIONS)} value={decision} onChange={(e) => setDecision(e.target.value)} />
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      <button className="btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save review'}</button>
    </form>
  )
}

export default function OrgSubmissions() {
  const [rows, setRows] = useState(null)
  const [err, setErr] = useState('')
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('submissions')
      .select('id,status,submission_text,submission_url,file_path,submitted_at,challenges(title),profiles(full_name,college_name,degree),reviews(*)')
      .order('submitted_at', { ascending: false })
    if (error) setErr(error.message)
    setRows(data || [])
  }, [])
  useEffect(() => { load() }, [load])

  return (
    <div className="space-y-4">
      <Seo title="Submissions | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Submissions and evaluation</h1>
      {err && <Notice>{err}</Notice>}
      {rows === null ? <p className="text-muted">Loading…</p> : rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">No submissions yet.</p>
      ) : (
        <ul className="space-y-4">
          {rows.map((s) => (
            <li key={s.id} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-bold">{s.profiles?.full_name || 'Student'}</h2>
                <StatusBadge status={s.status === 'revision_requested' ? 'pending' : s.status} /><span className="text-xs text-muted">{s.status.replace('_', ' ')}</span>
              </div>
              <p className="text-sm text-muted">{s.challenges?.title} · {[s.profiles?.degree, s.profiles?.college_name].filter(Boolean).join(', ')} · submitted {formatDate(s.submitted_at)}</p>
              <div className="space-y-2 rounded-xl bg-canvas p-3 text-sm">
                {s.submission_text && <p className="whitespace-pre-line">{s.submission_text}</p>}
                {s.submission_url && <p><a href={s.submission_url} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">{s.submission_url}</a></p>}
                {s.file_path && <button className="inline-flex items-center gap-1 font-medium text-primary underline" onClick={() => openFile(s.file_path)}><Paperclip size={14} />{fileLabel(s.file_path)}</button>}
              </div>
              <ReviewList reviews={s.reviews} />
              {s.status === 'submitted' && <ReviewForm submissionId={s.id} onDone={load} />}
              {s.status === 'revision_requested' && <p className="text-sm text-muted">Waiting for the student to resubmit.</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
