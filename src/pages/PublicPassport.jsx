import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BadgeCheck, GraduationCap } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import Avatar from '../components/Avatar.jsx'
import { supabase, isConfigured } from '../lib/supabase.js'
import { formatDate } from '../data/challenges.js'

export default function PublicPassport() {
  const { slug } = useParams()
  const [state, setState] = useState({ loading: isConfigured, p: null, projects: [] })
  useEffect(() => {
    if (!isConfigured) return
    Promise.all([
      supabase.from('public_profiles').select('*').eq('public_slug', slug).maybeSingle(),
      supabase.from('public_passport_projects').select('*').eq('public_slug', slug).order('reviewed_at', { ascending: false }),
    ]).then(([a, b]) => setState({ loading: false, p: a.data, projects: b.data || [] }))
  }, [slug])

  if (state.loading) return <p className="container-page py-24 text-center text-muted">Loading…</p>
  const { p, projects } = state
  if (!p) return (
    <div className="container-page py-24 text-center">
      <Seo title="Skill Passport not found | SkillBridge" />
      <h1 className="text-2xl font-bold">This Skill Passport is not available</h1>
      <p className="mt-2 text-muted">It may be private or the link may be wrong.</p>
      <Link to="/" className="btn-primary mt-6">Go to SkillBridge</Link>
    </div>
  )
  const edu = [p.degree, p.department].filter(Boolean).join(', ')
  return (
    <div className="container-page max-w-3xl py-10">
      <Seo title={`${p.full_name} | Skill Passport | SkillBridge`} description={`Verified projects and skills of ${p.full_name} on SkillBridge.`} />
      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <Avatar url={p.avatar_url} name={p.full_name} size={88} />
          <div>
            <p className="inline-flex items-center gap-1 text-xs font-semibold text-accent"><BadgeCheck size={14} /> SkillBridge Skill Passport</p>
            <h1 className="text-3xl font-extrabold tracking-tight">{p.full_name}</h1>
            {(edu || p.college_name) && <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><GraduationCap size={16} />{[edu, p.college_name, p.graduation_year && `Class of ${p.graduation_year}`].filter(Boolean).join(' · ')}</p>}
          </div>
        </div>
        {p.bio && <p className="mt-5 whitespace-pre-line text-sm text-slate-700">{p.bio}</p>}
        {p.skills?.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{p.skills.map((s) => <span key={s} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">{s}</span>)}</div>}
        {p.interests?.length > 0 && <p className="mt-3 text-sm text-muted">Interests: {p.interests.join(', ')}</p>}
      </header>

      <section className="mt-8">
        <h2 className="text-xl font-extrabold">Verified projects</h2>
        {projects.length === 0 ? <p className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-muted">No verified projects yet.</p> : (
          <ul className="mt-4 space-y-4">
            {projects.map((r, i) => (
              <li key={i} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold"><span className="rounded-full bg-blue-50 px-2.5 py-1 text-primary">{r.category}</span><span className="rounded-full bg-slate-100 px-2.5 py-1">{r.difficulty}</span><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">Verified · {r.score}/100</span></div>
                <h3 className="mt-3 font-bold">{r.title}</h3>
                <p className="text-sm text-muted">{r.organization_name} · {formatDate(r.reviewed_at)}</p>
                <blockquote className="mt-3 whitespace-pre-line border-l-4 border-accent bg-canvas p-3 text-sm text-slate-700">{r.feedback}</blockquote>
              </li>
            ))}
          </ul>
        )}
      </section>
      <p className="mt-8 text-center text-xs text-muted">Verified by reviewers on SkillBridge. <Link to="/" className="underline">Learn more</Link></p>
    </div>
  )
}
