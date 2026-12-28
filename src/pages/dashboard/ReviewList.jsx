import { formatDate } from '../../data/challenges.js'
import StatusBadge from '../../components/StatusBadge.jsx'
import { RUBRIC } from '../../data/rubric.js'

export default function ReviewList({ reviews }) {
  if (!reviews?.length) return null
  const sorted = [...reviews].sort((a, b) => new Date(b.reviewed_at) - new Date(a.reviewed_at))
  return (
    <ul className="space-y-3">
      {sorted.map((r) => (
        <li key={r.id || r.reviewed_at} className="rounded-xl border border-slate-200 bg-canvas p-3 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <b>Score {r.score}/100</b><StatusBadge status={r.verification_status === 'revision_requested' ? 'pending' : r.verification_status} />
            <span className="text-muted">{r.verification_status.replace('_', ' ')} · {formatDate(r.reviewed_at)}</span>
          </div>
          {r.rubric && Object.keys(r.rubric).length > 0 && (
            <p className="mt-1 text-xs text-muted">{RUBRIC.map(([k, l]) => `${l}: ${r.rubric[k] ?? '-'}/25`).join(' · ')}</p>
          )}
          <p className="mt-2 whitespace-pre-line">{r.feedback}</p>
        </li>
      ))}
    </ul>
  )
}
