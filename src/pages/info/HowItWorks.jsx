import { Link } from 'react-router-dom'
import Seo from '../../components/Seo.jsx'
import Reveal from '../../components/Reveal.jsx'
import PageHeader from '../../components/PageHeader.jsx'

const tracks = [
  ['Students', ['Create an account and complete your profile.', 'Browse and filter challenges, then apply with a short message.', 'When an organization accepts you, open your project workspace.', 'Tick off the checklist and submit text, a link or a file.', 'Receive a score and feedback. Revise if the reviewer asks.', 'Optionally switch on your public Skill Passport.']],
  ['Organizations', ['Register and complete your organization profile.', 'Wait for verification by the SkillBridge team.', 'Create and publish a challenge with clear deliverables.', 'Review applications and accept students.', 'Evaluate submissions with the four-part rubric and written feedback.']],
  ['Colleges', ['Register and complete your institution profile.', 'Wait for verification.', 'Invite students by email. They must accept.', 'Assign mentors and monitor participation, submissions and verified outcomes.']],
]

export default function HowItWorks() {
  return (
    <>
      <Seo title="How It Works | SkillBridge" description="How students, organizations and colleges use SkillBridge, step by step." />
      <PageHeader eyebrow="How it works" title="Simple steps. Real evidence." intro="One platform, three journeys. Here is how each group uses SkillBridge." />
      <div className="container-page grid gap-6 py-16 lg:grid-cols-3">
        {tracks.map(([t, steps], i) => (
          <Reveal key={t} delay={i * 80}><section className="h-full rounded-3xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-extrabold">{t}</h2>
            <ol className="mt-4 space-y-3">{steps.map((s, n) => <li key={s} className="flex gap-3 text-sm text-slate-700"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-primary">{n + 1}</span>{s}</li>)}</ol>
          </section></Reveal>
        ))}
      </div>
      <div className="container-page pb-16 text-center"><Link to="/register" className="btn-primary !px-6 !py-3">Get started</Link></div>
    </>
  )
}
