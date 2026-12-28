import { Link } from 'react-router-dom'
import { Target, Eye, HeartHandshake, Mail, Building } from 'lucide-react'
import Seo from '../../components/Seo.jsx'
import Reveal from '../../components/Reveal.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Avatar from '../../components/Avatar.jsx'
import { SITE, mailtoLink } from '../../config/site.js'

export default function About() {
  return (
    <>
      <Seo title="About SkillBridge" description="SkillBridge is a real-world experience and practical skill development ecosystem by Kharanshu Group of Industries." />
      <PageHeader eyebrow="About SkillBridge" title="A bridge from classroom learning to real-world ability." intro="SkillBridge is a practical skill development ecosystem that connects students, colleges, mentors and organizations through real challenges." />

      <section className="container-page grid gap-6 py-16 md:grid-cols-3">
        {[[Target, 'Our mission', 'To help every college student build credible, reviewed evidence of practical ability, starting with Indian undergraduate students.'], [Eye, 'Our vision', 'A nationwide platform where millions of students gain real-world experience and organizations discover emerging talent.'], [HeartHandshake, 'Our approach', 'Challenges from verified organizations, honest reviewer feedback and profiles that students control.']].map(([Icon, t, d], i) => (
          <Reveal key={t} delay={i * 80}><div className="card-lift h-full rounded-2xl border border-slate-200 bg-white p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-primary"><Icon size={22} /></span>
            <h2 className="mt-4 font-bold">{t}</h2><p className="mt-1 text-sm text-muted">{d}</p>
          </div></Reveal>
        ))}
      </section>

      <section className="bg-white py-16">
        <div className="container-page grid gap-10 md:grid-cols-2">
          <Reveal><h2 className="text-2xl font-extrabold tracking-tight">What SkillBridge is, and is not</h2>
            <p className="mt-3 text-muted">SkillBridge is not an online course platform, a coaching website or a college ERP. It does not teach through videos. It gives students real problems to solve and a structured way to prove the results.</p>
            <p className="mt-3 text-muted">Students discover challenges, apply, complete the work, upload evidence and receive reviewer feedback. Colleges follow participation and outcomes. Organizations publish genuine challenges and evaluate submissions.</p>
          </Reveal>
          <Reveal delay={100}><h2 className="text-2xl font-extrabold tracking-tight">Principles we hold to</h2>
            <ul className="mt-3 space-y-3 text-sm text-slate-700">
              {['Evidence of ability matters more than completion certificates.', 'Organizations are verified before they can publish.', 'Student profiles are private unless the student chooses to share them.', 'Reviewer feedback is recorded permanently and cannot be edited later.', 'We never present unverified numbers or partners as real.'].map((p) => <li key={p} className="flex gap-2"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />{p}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-16">
        <Reveal><h2 className="text-2xl font-extrabold tracking-tight">Founder</h2>
          <div className="mt-6 flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <Avatar name={SITE.owner.name} size={84} />
            <div>
              <p className="text-xl font-extrabold">{SITE.owner.name}</p>
              <p className="text-sm font-medium text-primary">{SITE.owner.title}, {SITE.owner.org}</p>
              <p className="mt-2 text-sm text-muted">SkillBridge is a venture of {SITE.company}, founded to make practical experience and verified skills accessible to every student.</p>
              <a href={mailtoLink('Message for the founder')} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary"><Mail size={16} /> {SITE.email}</a>
            </div>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted"><Building size={16} /> SkillBridge is operated by {SITE.company}.</p>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/contact" className="btn-primary">Contact us</Link><Link to="/how-it-works" className="btn-outline">How it works</Link></div>
      </section>
    </>
  )
}
