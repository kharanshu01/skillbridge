import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, UserPlus, Hammer, MessageSquareText, BadgeCheck, Briefcase, LayoutDashboard, Building2, GraduationCap, Users, ArrowRight, ShieldCheck, FileCheck2, Lock, Sparkles, CheckCircle2 } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'
import ChallengeCard from '../components/ChallengeCard.jsx'
import { useChallenges } from '../lib/useChallenges.js'
import { supabase, isConfigured } from '../lib/supabase.js'
import { useCategories } from '../lib/useCategories.js'

const steps = [
  [Compass, 'Discover a Challenge', 'Browse practical problems published by verified organizations.'],
  [UserPlus, 'Apply and Participate', 'Send a short application and get accepted by the organization.'],
  [Hammer, 'Build and Submit', 'Work through a task checklist and submit links or files.'],
  [MessageSquareText, 'Receive Feedback', 'Get a rubric-based score and written feedback.'],
  [BadgeCheck, 'Showcase Your Skills', 'Add verified work to a Skill Passport you control.'],
]
const features = [
  [Briefcase, 'Real-world Challenges', 'Tasks drawn from genuine needs, not textbook exercises.'],
  [LayoutDashboard, 'Student Workspace', 'Checklist, deadlines and submissions in one place.'],
  [BadgeCheck, 'Verified Skill Passport', 'A shareable profile that is public only if you choose.'],
  [GraduationCap, 'Institution Dashboard', 'Colleges track participation, progress and outcomes.'],
  [Building2, 'Organization Collaboration', 'Publish challenges, shortlist applicants, review work.'],
  [Users, 'Mentor Feedback', 'Written feedback and revision requests on every submission.'],
]
const principles = [
  [FileCheck2, 'Evidence over certificates'], [ShieldCheck, 'Organizations are verified'],
  [Lock, 'Private by default'], [Sparkles, 'Built for college students'],
]

function Journey() {
  const rows = [['Challenge published', 'Organization'], ['Application accepted', 'Student'], ['Work submitted', 'Student'], ['Reviewed and verified', 'Reviewer']]
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-blue-200/60 via-teal-100/60 to-transparent blur-2xl" aria-hidden="true" />
      <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-900/10">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">The SkillBridge journey</p>
        <ol className="mt-4 space-y-4">
          {rows.map(([t, who], i) => (
            <li key={t} className="flex items-center gap-3">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${i === 3 ? 'bg-accent text-white' : 'bg-blue-50 text-primary'}`}>{i === 3 ? <CheckCircle2 size={18} /> : i + 1}</span>
              <div className="flex-1 rounded-xl border border-slate-200 bg-canvas px-3 py-2"><p className="text-sm font-semibold">{t}</p><p className="text-xs text-muted">{who}</p></div>
            </li>
          ))}
        </ol>
        <div className="float absolute -right-4 -top-4 hidden items-center gap-2 rounded-2xl border border-teal-200 bg-white px-3 py-2 text-xs font-semibold text-teal-700 shadow-lg sm:flex"><BadgeCheck size={16} /> Verified Skill Passport</div>
        <div className="float absolute -bottom-4 -left-4 hidden items-center gap-2 rounded-2xl border border-blue-200 bg-white px-3 py-2 text-xs font-semibold text-primary shadow-lg sm:flex" style={{ animationDelay: '1.5s' }}><MessageSquareText size={16} /> Reviewer feedback</div>
      </div>
    </div>
  )
}

function LiveStats() {
  const [s, setS] = useState(null)
  useEffect(() => { if (isConfigured) supabase.rpc('public_stats').then(({ data }) => setS(data)) }, [])
  if (!s) return null
  const items = [['Verified organizations', s.organizations], ['Live challenges', s.challenges], ['Students joined', s.students], ['Verified projects', s.verified_projects]]
  const empty = items.every(([, v]) => !v)
  return (
    <section className="bg-white py-14">
      <div className="container-page">
        {empty ? (
          <Reveal className="rounded-3xl border border-dashed border-slate-300 bg-canvas p-8 text-center">
            <h2 className="text-2xl font-bold">We are onboarding our first partners</h2>
            <p className="mx-auto mt-2 max-w-xl text-muted">SkillBridge is launching. Be among the first organizations and students to build a track record here.</p>
          </Reveal>
        ) : (
          <Reveal><dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {items.map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-slate-200 bg-canvas p-5 text-center">
                <dd className="text-4xl font-extrabold text-gradient">{v}</dd><dt className="mt-1 text-sm text-muted">{k}</dt>
              </div>
            ))}
          </dl></Reveal>
        )}
      </div>
    </section>
  )
}

export default function Home() {
  const { items } = useChallenges()
  const cats = useCategories()
  return (
    <>
      <Seo title="SkillBridge | Learn by Solving. Grow by Doing." description="Discover real-world challenges, build practical experience and showcase verified skills. SkillBridge by Kharanshu Group of Industries." />

      <section className="relative overflow-hidden bg-white">
        <div className="bg-dots absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-primary"><Sparkles size={14} /> Learn by Solving. Grow by Doing.</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">Your Skills Deserve More Than a <span className="text-gradient">Certificate.</span></h1>
            <p className="mt-5 max-w-xl text-lg text-muted">Discover real-world challenges, build practical experience, and showcase what you can actually do.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/challenges" className="btn-primary !px-6 !py-3">Explore Challenges <ArrowRight size={16} /></Link>
              <Link to="/register" className="btn-outline !px-6 !py-3">Join SkillBridge</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
              {principles.slice(0, 3).map(([Icon, t]) => <li key={t} className="inline-flex items-center gap-2"><Icon size={16} className="text-accent" />{t}</li>)}
            </ul>
          </div>
          <Journey />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-canvas">
        <div className="container-page grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
          {principles.map(([Icon, t]) => <div key={t} className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Icon size={18} className="text-primary" />{t}</div>)}
        </div>
      </section>

      <section className="container-page py-20">
        <Reveal><p className="text-sm font-semibold text-primary">The problem</p>
          <h2 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">Students graduate with degrees, but little proof of what they can do.</h2></Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[['Experience is hard to find', 'Most degree programmes offer limited exposure to real problems before graduation.'], ['Certificates say little', 'A completion certificate shows attendance. It rarely shows ability.'], ['Hiring needs evidence', 'Employers and institutions want credible, reviewed examples of practical work.']].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}><div className="card-lift h-full rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-bold">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></div></Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-page">
          <Reveal><p className="text-sm font-semibold text-primary">How it works</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">From challenge to credible evidence in five steps</h2></Reveal>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 70}><li className="card-lift h-full rounded-2xl border border-slate-200 bg-canvas p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white"><Icon size={20} /></span>
                <p className="mt-4 text-xs font-semibold text-muted">Step {i + 1}</p><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p>
              </li></Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-20">
        <Reveal><p className="text-sm font-semibold text-primary">Platform</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Everything the ecosystem needs</h2></Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 80}><div className="card-lift h-full rounded-2xl border border-slate-200 bg-white p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-accent"><Icon size={22} /></span>
              <h3 className="mt-4 font-bold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p>
            </div></Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-page">
          <div className="flex items-end justify-between gap-4">
            <Reveal><p className="text-sm font-semibold text-primary">Challenges</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Latest challenges</h2>
              <p className="mt-2 text-sm text-muted">Across {cats.join(', ')}.</p></Reveal>
            <Link to="/challenges" className="hidden items-center gap-1 text-sm font-semibold text-primary sm:inline-flex">View all <ArrowRight size={16} /></Link>
          </div>
          {items.length ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.slice(0, 3).map((c) => <ChallengeCard key={c.id} c={c} />)}</div>
          ) : (
            <Reveal className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-canvas p-10 text-center">
              <h3 className="text-xl font-bold">The first challenges are on their way</h3>
              <p className="mx-auto mt-2 max-w-lg text-muted">Verified organizations are preparing their first practical challenges. Create your account now to be ready, or register your organization to publish one.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3"><Link to="/register" className="btn-primary">Create an account</Link><Link to="/organizations" className="btn-outline">Publish a challenge</Link></div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="container-page grid gap-6 py-20 md:grid-cols-2">
        <Reveal><div className="h-full rounded-3xl bg-ink p-8 text-white sm:p-10">
          <GraduationCap className="text-accent" size={28} />
          <h2 className="mt-4 text-2xl font-bold">For institutions</h2>
          <p className="mt-3 text-slate-300">See which students are taking part, which projects are active and which achievements are verified. Students join your institution only when they accept your invitation.</p>
          <Link to="/colleges" className="btn mt-6 bg-white text-ink hover:bg-slate-100">For Colleges</Link>
        </div></Reveal>
        <Reveal delay={100}><div className="h-full rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
          <Building2 className="text-primary" size={28} />
          <h2 className="mt-4 text-2xl font-bold">For organizations</h2>
          <p className="mt-3 text-muted">Publish a meaningful challenge, review applicants, score submissions with a clear rubric and discover capable emerging talent.</p>
          <Link to="/organizations" className="btn-primary mt-6">For Organizations</Link>
        </div></Reveal>
      </section>

      {isConfigured && <LiveStats />}

      <section className="container-page py-20">
        <Reveal><div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-teal-500 px-6 py-14 text-center text-white sm:px-12">
          <div className="bg-dots absolute inset-0 opacity-10" aria-hidden="true" />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">Stop Collecting Certificates. Start Building Evidence.</h2>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/register" className="btn bg-white !px-6 !py-3 text-primary hover:bg-blue-50">Join SkillBridge</Link>
            <Link to="/challenges" className="btn border border-white/60 !px-6 !py-3 text-white hover:bg-white/10">Explore Challenges</Link>
          </div>
        </div></Reveal>
      </section>
    </>
  )
}
