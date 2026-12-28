import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../../components/Seo.jsx'
import { StatCard } from '../../components/StatCard.jsx'
import { Notice } from '../../components/Form.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { supabase } from '../../lib/supabase.js'
import { useMyOrg } from '../../lib/useMyOrg.js'
import { useMyInstitution } from '../../lib/useMyInstitution.js'

const cnt = (table, f) => {
  let q = supabase.from(table).select('id', { count: 'exact', head: true })
  if (f) q = f(q)
  return q.then((r) => r.count ?? 0)
}
function useCounts(make, ready = true) {
  const [v, setV] = useState(null)
  useEffect(() => { if (!ready) return; let on = true; Promise.all(make()).then((r) => on && setV(r)); return () => { on = false } }, [ready]) // eslint-disable-line
  return v || []
}

function Shell({ title, children }) {
  const { profile } = useAuth()
  return (
    <div className="space-y-5">
      <Seo title="Dashboard | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">{title}{profile?.full_name ? `, ${profile.full_name}` : ''}</h1>
      {children}
    </div>
  )
}

function Student() {
  const { user, profile } = useAuth()
  const [a, active, s, v] = useCounts(() => [
    cnt('applications', (q) => q.eq('student_id', user.id)),
    cnt('applications', (q) => q.eq('student_id', user.id).eq('status', 'accepted')),
    cnt('submissions', (q) => q.eq('student_id', user.id)),
    cnt('submissions', (q) => q.eq('student_id', user.id).eq('status', 'verified')),
  ])
  return (
    <Shell title="Welcome">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><StatCard label="Applications" value={a} /><StatCard label="Accepted projects" value={active} /><StatCard label="Submissions" value={s} /><StatCard label="Verified projects" value={v} /></div>
      {!profile.college_name && <Notice kind="ok">Complete your profile so organizations can see your college and skills. <Link to="/student/profile" className="font-semibold underline">Edit profile</Link></Notice>}
      <div className="flex flex-wrap gap-2"><Link to="/challenges" className="btn-primary">Explore challenges</Link><Link to="/student/projects" className="btn-outline">Active projects</Link><Link to="/student/passport" className="btn-outline">Skill Passport</Link></div>
    </Shell>
  )
}

function Organization() {
  const { org, loading } = useMyOrg()
  const [pub, draft, pend, rev] = useCounts(() => [
    cnt('challenges', (q) => q.eq('organization_id', org.id).eq('status', 'published')),
    cnt('challenges', (q) => q.eq('organization_id', org.id).eq('status', 'draft')),
    cnt('applications', (q) => q.eq('status', 'pending')),
    cnt('submissions', (q) => q.eq('status', 'submitted')),
  ], Boolean(org))
  if (loading) return <p className="text-muted">Loading…</p>
  return (
    <Shell title="Welcome">
      {!org ? <Notice kind="ok">Start by creating your organization profile. <Link to="/organization/profile" className="font-semibold underline">Create profile</Link></Notice> : (<>
        <div className="flex items-center gap-2 text-sm">Verification status: <StatusBadge status={org.verification_status} /></div>
        {org.verification_status !== 'verified' && <Notice kind="ok">You can create drafts now. Publishing unlocks once the SkillBridge team verifies your organization.</Notice>}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><StatCard label="Published challenges" value={pub} /><StatCard label="Drafts" value={draft} /><StatCard label="Pending applications" value={pend} /><StatCard label="Awaiting review" value={rev} /></div>
        <div className="flex flex-wrap gap-2"><Link to="/organization/challenges/new" className="btn-primary">Create challenge</Link><Link to="/organization/applications" className="btn-outline">Applications</Link><Link to="/organization/submissions" className="btn-outline">Submissions</Link></div>
      </>)}
    </Shell>
  )
}

function Institution() {
  const { inst, loading } = useMyInstitution()
  const [act, inv, pend, ver] = useCounts(() => [
    cnt('institution_memberships', (q) => q.eq('status', 'active')),
    cnt('institution_memberships', (q) => q.eq('status', 'invited')),
    cnt('submissions', (q) => q.eq('status', 'submitted')),
    cnt('submissions', (q) => q.eq('status', 'verified')),
  ], Boolean(inst))
  if (loading) return <p className="text-muted">Loading…</p>
  return (
    <Shell title="Welcome">
      {!inst ? <Notice kind="ok">Start by creating your institution profile. <Link to="/institution/profile" className="font-semibold underline">Create profile</Link></Notice> : (<>
        <div className="flex items-center gap-2 text-sm">Verification status: <StatusBadge status={inst.verification_status} /></div>
        {inst.verification_status !== 'verified' && <Notice kind="ok">You can invite students once the SkillBridge team verifies your institution.</Notice>}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><StatCard label="Active students" value={act} /><StatCard label="Pending invitations" value={inv} /><StatCard label="Pending submissions" value={pend} /><StatCard label="Verified projects" value={ver} /></div>
        <div className="flex flex-wrap gap-2"><Link to="/institution/students" className="btn-primary">Manage students</Link><Link to="/institution/monitoring" className="btn-outline">Project monitoring</Link></div>
      </>)}
    </Shell>
  )
}

export default function Overview({ role }) {
  return role === 'student' ? <Student /> : role === 'organization' ? <Organization /> : <Institution />
}
