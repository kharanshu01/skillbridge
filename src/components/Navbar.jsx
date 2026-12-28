import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import AuthButtons from './AuthButtons.jsx'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/challenges', label: 'Explore Challenges' },
  { to: '/students', label: 'For Students' },
  { to: '/colleges', label: 'For Colleges' },
  { to: '/organizations', label: 'For Organizations' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'text-primary' : 'text-slate-600 hover:text-ink'}`

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Main">
        <Link to="/" aria-label="SkillBridge home"><Logo /></Link>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => <NavLink key={l.to} {...l} className={linkClass}>{l.label}</NavLink>)}
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <AuthButtons />
        </div>
        <button className="rounded-lg p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 lg:hidden">
          <div className="flex flex-col py-2" onClick={() => setOpen(false)}>
            {links.map((l) => <NavLink key={l.to} {...l} className={linkClass}>{l.label}</NavLink>)}
          </div>
          <div className="flex gap-2" onClick={() => setOpen(false)}>
            <AuthButtons />
          </div>
        </div>
      )}
    </header>
  )
}
