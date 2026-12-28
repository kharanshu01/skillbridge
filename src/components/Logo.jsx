export default function Logo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="8" fill="#2563EB" />
        <path d="M5 19h18M8 19v-5a6 6 0 0 1 12 0v5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <circle cx="14" cy="9" r="1.8" fill="#14B8A6" />
      </svg>
      <span className={light ? 'text-white' : 'text-ink'}>SkillBridge</span>
    </span>
  )
}
