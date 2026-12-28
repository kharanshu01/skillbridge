import { Link } from 'react-router-dom'
import { CalendarDays, ArrowUpRight } from 'lucide-react'
import { formatDate } from '../data/challenges.js'

const diffStyle = { Beginner: 'bg-emerald-50 text-emerald-700', Intermediate: 'bg-amber-50 text-amber-700', Advanced: 'bg-rose-50 text-rose-700' }

export default function ChallengeCard({ c }) {
  return (
    <Link to={`/challenges/${c.id}`} className="card-lift group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-primary">{c.category}</span>
        <span className={`rounded-full px-2.5 py-1 ${diffStyle[c.difficulty]}`}>{c.difficulty}</span>
        <ArrowUpRight size={18} className="ml-auto text-slate-300 transition group-hover:text-primary" />
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug group-hover:text-primary">{c.title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted">{c.summary}</p>
      <p className="mt-4 text-sm font-medium text-slate-700">{c.organization}</p>
      {c.deadline && <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted"><CalendarDays size={14} /> Due {formatDate(c.deadline)}</p>}
    </Link>
  )
}
