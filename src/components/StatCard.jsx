export function StatCard({ label, value, hint }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-3xl font-extrabold tracking-tight">{value ?? '…'}</p>
      <p className="mt-1 text-sm font-medium text-slate-700">{label}</p>
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  )
}

export function Bars({ title, data }) {
  const max = Math.max(1, ...data.map(([, v]) => v))
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="font-bold">{title}</h2>
      {data.every(([, v]) => v === 0) ? <p className="mt-3 text-sm text-muted">No data yet.</p> : (
        <ul className="mt-3 space-y-2">
          {data.map(([label, v]) => (
            <li key={label} className="text-sm">
              <div className="flex justify-between"><span className="capitalize">{label.replace('_', ' ')}</span><b>{v}</b></div>
              <div className="mt-1 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-primary" style={{ width: `${(v / max) * 100}%` }} /></div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
