export default function PageHeader({ eyebrow, title, intro }) {
  return (
    <div className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div className="bg-dots absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="container-page relative py-14 sm:py-20">
        {eyebrow && <p className="text-sm font-semibold text-primary">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
      </div>
    </div>
  )
}
