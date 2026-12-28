import { Link } from 'react-router-dom'
import { Notice } from '../../components/Form.jsx'
import Seo from '../../components/Seo.jsx'
import { StatCard, Bars } from '../../components/StatCard.jsx'
import { useMyInstitution } from '../../lib/useMyInstitution.js'
import { useInstData } from '../../lib/useInstData.js'

function Body({ inst }) {
  const d = useInstData(inst.id)
  if (d.loading) return <p className="text-muted">Loading…</p>
  const by = (st) => d.submissions.filter((s) => s.status === st).length
  const total = d.submissions.length
  const rate = total ? Math.round((by('verified') / total) * 100) + '%' : '-'
  return (
    <div className="space-y-4">
      {d.error && <Notice>{d.error}</Notice>}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><StatCard label="Active students" value={d.students.length} /><StatCard label="Pending invitations" value={d.invited} /><StatCard label="Total submissions" value={total} /><StatCard label="Verified rate" value={rate} hint="Verified submissions out of all submissions" /></div>
      <div className="grid gap-4 md:grid-cols-2">
        <Bars title="Submissions by status" data={['submitted', 'revision_requested', 'reviewed', 'verified'].map((s) => [s, by(s)])} />
        <Bars title="Student participation" data={[['accepted projects', d.accepted.length], ['active students', d.students.length], ['students with a submission', new Set(d.submissions.map((s) => s.student_id)).size]]} />
      </div>
      <p className="text-xs text-muted">Reports are based on students who have accepted your invitation.</p>
    </div>
  )
}

export default function InstAnalytics() {
  const { inst, loading } = useMyInstitution()
  return (
    <div className="space-y-4">
      <Seo title="Analytics and Reports | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Analytics and reports</h1>
      {loading ? <p className="text-muted">Loading…</p> : !inst ? <Notice kind="ok">Create your <Link to="/institution/profile" className="font-semibold underline">institution profile</Link> first.</Notice> : <Body inst={inst} />}
    </div>
  )
}
