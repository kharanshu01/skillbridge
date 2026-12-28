import { NavLink, Outlet } from 'react-router-dom'
import Avatar from '../../components/Avatar.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

const nav = {
  student: [['/student', 'Overview', true], ['/student/profile', 'My Profile'], ['/challenges', 'Explore Challenges'], ['/student/applications', 'My Applications'], ['/student/projects', 'Active Projects'], ['/student/feedback', 'Feedback and Reviews'], ['/student/passport', 'Skill Passport'], ['/student/achievements', 'Achievements'], ['/student/settings', 'Account Settings']],
  organization: [['/organization', 'Overview', true], ['/organization/profile', 'Organization Profile'], ['/organization/challenges/new', 'Create Challenge'], ['/organization/challenges', 'Manage Challenges', true], ['/organization/applications', 'Applications'], ['/organization/submissions', 'Evaluation and Feedback'], ['/organization/settings', 'Settings']],
  institution: [['/institution', 'Overview', true], ['/institution/profile', 'Institution Profile'], ['/institution/students', 'Student Management'], ['/institution/monitoring', 'Project Monitoring'], ['/institution/mentors', 'Mentor Management'], ['/institution/analytics', 'Analytics and Reports'], ['/institution/settings', 'Settings']],
  admin: [['/admin', 'Overview', true], ['/admin/users', 'User Management'], ['/admin/verification', 'Verification'], ['/admin/moderation', 'Challenge Moderation'], ['/admin/reports', 'Reports and Complaints'], ['/admin/categories', 'Categories'], ['/admin/analytics', 'Platform Analytics']],
}

export default function DashboardLayout({ role }) {
  const { profile } = useAuth()
  const cls = ({ isActive }) => `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-blue-50 text-primary' : 'text-slate-600 hover:bg-slate-100'}`
  return (
    <div className="container-page grid gap-6 py-8 md:grid-cols-[230px_1fr]">
      <aside>
        <div className="mb-3 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
          <Avatar url={profile?.avatar_url} name={profile?.full_name} />
          <div className="min-w-0"><p className="truncate text-sm font-semibold">{profile?.full_name || 'Account'}</p><p className="text-xs capitalize text-muted">{role}</p></div>
        </div>
        <nav className="flex gap-1 overflow-x-auto pb-1 md:flex-col" aria-label="Dashboard">
          {nav[role].map(([to, label, end]) => <NavLink key={to} to={to} end={end} className={cls}>{label}</NavLink>)}
        </nav>
      </aside>
      <section className="min-w-0"><Outlet /></section>
    </div>
  )
}
