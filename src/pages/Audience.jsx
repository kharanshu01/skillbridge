import { Link } from 'react-router-dom'
import { Briefcase, LayoutDashboard, MessageSquareText, BadgeCheck, GraduationCap, UserCheck, BarChart3, Users, ShieldCheck, FileCheck2, Search, ClipboardList, Lock, CheckCircle2 } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'
import PageHeader from '../components/PageHeader.jsx'

function Layout({ seo, eyebrow, title, intro, benefits, steps, cta, note }) {
  return (
    <>
      <Seo title={`${seo} | SkillBridge`} description={intro} />
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      <section className="container-page py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 80}><div className="card-lift h-full rounded-2xl border border-slate-200 bg-white p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-primary"><Icon size={22} /></span>
              <h2 className="mt-4 font-bold">{t}</h2><p className="mt-1 text-sm text-muted">{d}</p>
            </div></Reveal>
          ))}
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="container-page">
          <h2 className="text-2xl font-extrabold tracking-tight">How it works for you</h2>
          <ol className="mt-6 space-y-3">
            {steps.map((s, i) => (
              <Reveal key={s} delay={i * 60}><li className="flex gap-4 rounded-2xl border border-slate-200 bg-canvas p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{i + 1}</span><p className="pt-1 text-sm text-slate-700">{s}</p>
              </li></Reveal>
            ))}
          </ol>
          {note && <p className="mt-6 flex gap-2 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900"><CheckCircle2 size={18} className="mt-0.5 shrink-0" />{note}</p>}
          <div className="mt-8 flex flex-wrap gap-3">{cta.map(([label, to, primary]) => <Link key={label} to={to} className={primary ? 'btn-primary' : 'btn-outline'}>{label}</Link>)}</div>
        </div>
      </section>
    </>
  )
}

export const ForStudents = () => (
  <Layout seo="For Students" eyebrow="For students" title="Turn coursework into proof of work."
    intro="Take on real challenges, get reviewed by the people who set them, and build a profile that shows what you can actually do."
    benefits={[[Briefcase, 'Real challenges', 'Work on practical problems from verified organizations in technology, business, research, design and more.'], [LayoutDashboard, 'A proper workspace', 'Track your checklist and deadline, and submit links or files from one place.'], [MessageSquareText, 'Honest feedback', 'Every submission gets a rubric-based score and written feedback, with revision requests when needed.'], [BadgeCheck, 'Verified Skill Passport', 'Verified projects collect into a shareable profile. It is public only if you switch it on.'], [GraduationCap, 'Built for undergraduates', 'Designed for B.Tech, BCA, BBA, BA, BSc and other degree students.'], [Lock, 'You stay in control', 'Your email is never shown publicly and your Skill Passport stays private until you consent.']]}
    steps={['Create a student account and complete your profile.', 'Browse challenges and apply with a short message.', 'Once accepted, open your project workspace and work through the checklist.', 'Submit your work as text, a link or a file.', 'Receive a score and feedback. Revise if asked.', 'Switch on your Skill Passport to share verified work.']}
    cta={[['Create student account', '/register', true], ['Explore challenges', '/challenges']]} />
)

export const ForColleges = () => (
  <Layout seo="For Colleges" eyebrow="For colleges and institutions" title="See practical learning, not just attendance."
    intro="Invite your students, follow their project participation and view verified achievements in one dashboard."
    benefits={[[UserCheck, 'Invite your students', 'Invite students by email. They appear in your dashboard only after they accept.'], [BarChart3, 'Progress analytics', 'Active projects, pending submissions and verified outcomes at a glance.'], [ClipboardList, 'Project monitoring', 'See which students have accepted projects and where submissions stand.'], [Users, 'Mentor directory', 'Record your faculty mentors and assign them to students.'], [FileCheck2, 'Verified achievements', 'Outcomes that external reviewers have actually checked.'], [ShieldCheck, 'Consent first', 'Institutions only see data of students who explicitly joined.']]}
    steps={['Register your institution and complete its profile.', 'Our team verifies the institution.', 'Invite students by their registered email address.', 'Students accept the invitation to join your institution.', 'Monitor participation, deadlines and verified achievements.']}
    note="Student data is visible to an institution only after the student accepts that institution's invitation, and the student can leave at any time."
    cta={[['Register your institution', '/register', true], ['Contact us', '/contact']]} />
)

export const ForOrganizations = () => (
  <Layout seo="For Organizations" eyebrow="For organizations and NGOs" title="Publish a challenge. Discover capable students."
    intro="Turn a real need into a practical challenge, review applicants, and evaluate the work with a clear rubric."
    benefits={[[Briefcase, 'Publish real challenges', 'Describe the task, deliverables, difficulty, eligibility and deadline.'], [Search, 'Review applicants', 'See each applicant’s college details and skills, then accept or reject.'], [ClipboardList, 'Structured evaluation', 'Score quality, completeness, communication and practical value, each out of 25.'], [MessageSquareText, 'Written feedback', 'Verify work, request a revision or reject, always with feedback.'], [ShieldCheck, 'Verified organizations', 'Every organization is checked before it can publish.'], [Users, 'Find emerging talent', 'Meet students who have demonstrated skills through real work.']]}
    steps={['Register your organization and complete its profile.', 'Our team verifies your organization.', 'Create a challenge and publish it.', 'Review applications and accept students.', 'Evaluate submissions with the rubric and give feedback.']}
    note="Challenges should be genuine learning tasks of reasonable scope. State clearly in the challenge description any terms that apply, such as intellectual property or compensation."
    cta={[['Register your organization', '/register', true], ['Contact us', '/contact']]} />
)
