import { Link } from 'react-router-dom'
import { Notice } from '../../components/Form.jsx'
import Seo from '../../components/Seo.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useMyInstitution } from '../../lib/useMyInstitution.js'
import { useInstData } from '../../lib/useInstData.js'
import { formatDate } from '../../data/challenges.js'

function Body({ inst }) {
  const d = useInstData(inst.id)
  if (d.loading) return <p className="text-muted">Loading…</p>
  const rows = d.students.map((m) => {
    const subs = d.submissions.filter((s) => s.student_id === m.student_id)
    const by = (st) => subs.filter((s) => s.status === st).length
    return { id: m.id, name: m.profiles?.full_name || 'Student', accepted: d.accepted.filter((a) => a.student_id === m.student_id).length, pending: by('submitted'), revision: by('revision_requested'), verified: by('verified') }
  })
  const nameOf = (sid) => d.students.find((m) => m.student_id === sid)?.profiles?.full_name || 'Student'
  return (
    <div className="space-y-5">
      {d.error && <Notice>{d.error}</Notice>}
      {rows.length === 0 ? <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">No active students yet. Invite students from Student Management.</p> : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-canvas text-xs uppercase text-muted"><tr><th className="p-3">Student</th><th className="p-3">Accepted projects</th><th className="p-3">Pending review</th><th className="p-3">In revision</th><th className="p-3">Verified</th></tr></thead>
            <tbody className="divide-y divide-slate-100">{rows.map((r) => <tr key={r.id}><td className="p-3 font-medium">{r.name}</td><td className="p-3">{r.accepted}</td><td className="p-3">{r.pending}</td><td className="p-3">{r.revision}</td><td className="p-3">{r.verified}</td></tr>)}</tbody>
          </table>
        </div>
      )}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">Recent submissions</h2>
        {d.submissions.length === 0 ? <p className="mt-2 text-sm text-muted">No submissions yet.</p> : (
          <ul className="mt-3 divide-y divide-slate-100">{d.submissions.slice(0, 15).map((s) => (
            <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
              <span><b>{nameOf(s.student_id)}</b> · {s.challenges?.title || 'Challenge'}</span>
              <span className="flex items-center gap-2 text-muted">{formatDate(s.submitted_at)}<StatusBadge status={s.status === 'revision_requested' ? 'pending' : s.status} /></span>
            </li>))}</ul>
        )}
      </section>
      {d.accepted.some((a) => a.challenges?.deadline) && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold">Upcoming deadlines</h2>
          <ul className="mt-3 divide-y divide-slate-100">{d.accepted.filter((a) => a.challenges?.deadline && new Date(a.challenges.deadline) > new Date()).sort((x, y) => new Date(x.challenges.deadline) - new Date(y.challenges.deadline)).slice(0, 10).map((a, i) => (
            <li key={i} className="flex justify-between gap-2 py-2 text-sm"><span><b>{nameOf(a.student_id)}</b> · {a.challenges.title}</span><span className="text-muted">{formatDate(a.challenges.deadline)}</span></li>))}</ul>
        </section>
      )}
    </div>
  )
}

export default function InstMonitoring() {
  const { inst, loading } = useMyInstitution()
  return (
    <div className="space-y-4">
      <Seo title="Project Monitoring | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Project monitoring</h1>
      {loading ? <p className="text-muted">Loading…</p> : !inst ? <Notice kind="ok">Create your <Link to="/institution/profile" className="font-semibold underline">institution profile</Link> first.</Notice> : <Body inst={inst} />}
    </div>
  )
}
