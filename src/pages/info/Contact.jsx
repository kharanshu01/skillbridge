import { useState } from 'react'
import { Mail, User, Building2, ExternalLink } from 'lucide-react'
import Seo from '../../components/Seo.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import { Field, TextArea, Select, Notice } from '../../components/Form.jsx'
import { SITE, mailtoLink, gmailLink } from '../../config/site.js'

const TOPICS = ['General enquiry', 'Student support', 'Organization partnership', 'College partnership', 'Report a problem', 'Media or other']

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', topic: TOPICS[0], message: '' })
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const subject = `[SkillBridge] ${f.topic}`
  const body = `${f.message}\n\n---\nName: ${f.name}\nReply to: ${f.email}`

  const valid = () => {
    if (!f.name.trim() || !f.message.trim()) { setErr('Please enter your name and a message.'); return false }
    setErr(''); return true
  }
  const gmail = () => { if (valid()) window.open(gmailLink(subject, body), '_blank', 'noopener') }
  const mail = () => { if (valid()) window.location.href = mailtoLink(subject, body) }

  return (
    <>
      <Seo title="Contact Us | SkillBridge" description={`Contact the SkillBridge team at ${SITE.email}.`} />
      <PageHeader eyebrow="Contact us" title="We would love to hear from you." intro="Questions, partnerships or feedback? Write to us and we will reply by email." />
      <div className="container-page grid gap-8 py-14 lg:grid-cols-5">
        <aside className="space-y-4 lg:col-span-2">
          {[[Mail, 'Email', SITE.email, mailtoLink('Enquiry from SkillBridge website')], [User, 'Founder', `${SITE.owner.name}, ${SITE.owner.title}`], [Building2, 'Company', SITE.company]].map(([Icon, l, v, href]) => (
            <div key={l} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-primary"><Icon size={20} /></span>
              <div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wide text-muted">{l}</p>
                {href ? <a href={href} className="break-words font-semibold text-primary hover:underline">{v}</a> : <p className="font-semibold">{v}</p>}</div>
            </div>
          ))}
        </aside>
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
          <h2 className="text-xl font-extrabold">Send us a message</h2>
          <p className="text-sm text-muted">Your message opens in your email so you can review and send it from your own account.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Your name" id="cname" required value={f.name} onChange={set('name')} />
            <Field label="Your email" id="cemail" type="email" value={f.email} onChange={set('email')} />
          </div>
          <Select label="Topic" id="topic" options={TOPICS} value={f.topic} onChange={set('topic')} />
          <TextArea label="Message" id="cmsg" rows={6} required value={f.message} onChange={set('message')} />
          {err && <Notice>{err}</Notice>}
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn-primary" onClick={gmail}><ExternalLink size={16} /> Open in Gmail</button>
            <button type="button" className="btn-outline" onClick={mail}><Mail size={16} /> Open in email app</button>
          </div>
        </form>
      </div>
    </>
  )
}
