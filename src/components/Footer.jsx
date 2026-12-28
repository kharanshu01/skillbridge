import { Link } from 'react-router-dom'
import { Mail, Linkedin, Instagram, Youtube, Twitter } from 'lucide-react'
import Logo from './Logo.jsx'
import { SITE, mailtoLink } from '../config/site.js'

const cols = [
  { title: 'Platform', items: [['Explore Challenges', '/challenges'], ['How It Works', '/how-it-works'], ['For Students', '/students'], ['For Colleges', '/colleges'], ['For Organizations', '/organizations']] },
  { title: 'Company', items: [['About SkillBridge', '/about'], ['Contact Us', '/contact'], ['FAQ', '/faq']] },
  { title: 'Legal', items: [['Privacy Policy', '/privacy'], ['Terms and Conditions', '/terms']] },
]
const socials = [['linkedin', Linkedin, 'LinkedIn'], ['instagram', Instagram, 'Instagram'], ['x', Twitter, 'X'], ['youtube', Youtube, 'YouTube']]

export default function Footer() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="container-page grid gap-10 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-3 max-w-xs text-sm text-slate-400">{SITE.tagline} Practical experience with evidence behind it.</p>
          <a href={mailtoLink('Enquiry from SkillBridge website')} className="mt-4 inline-flex items-center gap-2 text-sm text-slate-200 hover:text-white"><Mail size={16} /> {SITE.email}</a>
          <div className="mt-4 flex gap-3">
            {socials.filter(([k]) => SITE.social[k]).map(([k, Icon, label]) => (
              <a key={k} href={SITE.social[k]} target="_blank" rel="noopener noreferrer" aria-label={label} className="rounded-lg bg-slate-800 p-2 hover:bg-slate-700"><Icon size={16} /></a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="text-sm font-semibold text-white">{c.title}</h3>
            <ul className="mt-3 space-y-2 text-sm">{c.items.map(([l, to]) => <li key={to}><Link to={to} className="hover:text-white">{l}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-800">
        <div className="container-page flex flex-col gap-1 py-5 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.company}. All rights reserved.</p>
          <p>SkillBridge is a venture of {SITE.company}. Founder: {SITE.owner.name}.</p>
        </div>
      </div>
    </footer>
  )
}
