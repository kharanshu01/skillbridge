const styles = {
  pending: 'bg-amber-50 text-amber-700', draft: 'bg-slate-100 text-slate-700',
  published: 'bg-emerald-50 text-emerald-700', verified: 'bg-emerald-50 text-emerald-700', accepted: 'bg-emerald-50 text-emerald-700',
  closed: 'bg-slate-100 text-slate-700', rejected: 'bg-rose-50 text-rose-700', suspended: 'bg-rose-50 text-rose-700',
  removed: 'bg-rose-50 text-rose-700', withdrawn: 'bg-slate-100 text-slate-700',
}
export default function StatusBadge({ status }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${styles[status] || 'bg-slate-100 text-slate-700'}`}>{status}</span>
}
