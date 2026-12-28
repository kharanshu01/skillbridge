import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Copy, ExternalLink, Eye } from 'lucide-react'
import { Field, Notice } from '../../components/Form.jsx'
import Seo from '../../components/Seo.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { supabase } from '../../lib/supabase.js'

export default function Passport() {
  const { profile, refreshProfile } = useAuth()
  const [slug, setSlug] = useState(profile.public_slug || '')
  const [on, setOn] = useState(profile.is_public)
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)
  const url = profile.public_slug ? `${window.location.origin}/passport/${profile.public_slug}` : ''

  const save = async (e) => {
    e.preventDefault(); setMsg(null)
    const clean = slug.trim().toLowerCase()
    if (on && !clean) return setMsg({ kind: 'error', text: 'Choose a URL name to make your Skill Passport public.' })
    if (clean && !/^[a-z0-9-]{3,40}$/.test(clean)) return setMsg({ kind: 'error', text: 'URL name: 3 to 40 characters, lowercase letters, numbers and hyphens only.' })
    setBusy(true)
    const { error } = await supabase.from('profiles').update({ is_public: on, public_slug: clean || null }).eq('id', profile.id)
    setBusy(false)
    if (error) return setMsg({ kind: 'error', text: error.code === '23505' ? 'That URL name is already taken. Try another.' : error.message })
    await refreshProfile(); setMsg({ kind: 'ok', text: on ? 'Your Skill Passport is public.' : 'Your Skill Passport is private.' })
  }

  const copy = async () => { try { await navigator.clipboard.writeText(url); setMsg({ kind: 'ok', text: 'Link copied.' }) } catch { setMsg({ kind: 'error', text: 'Could not copy. Select and copy the link manually.' }) } }

  return (
    <div className="max-w-2xl space-y-5">
      <Seo title="Skill Passport | SkillBridge" />
      <h1 className="text-2xl font-extrabold tracking-tight">Skill Passport</h1>
      <p className="text-sm text-muted">Your Skill Passport is a shareable page with your verified projects and reviewer feedback. It stays private until you choose to publish it.</p>
      <form onSubmit={save} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" className="mt-1" checked={on} onChange={(e) => setOn(e.target.checked)} />
          <span className="text-sm"><b>I consent to making my Skill Passport public.</b><br /><span className="text-muted">Anyone with the link can see it. You can switch this off at any time.</span></span>
        </label>
        <Field label="Your public URL name" id="slug" hint={`Your link will be ${window.location.origin}/passport/${slug || 'your-name'}`} value={slug} onChange={(e) => setSlug(e.target.value)} />
        <div className="rounded-xl bg-canvas p-3 text-xs text-slate-700">
          <p className="font-semibold">What becomes public</p>
          <p className="mt-1">Name, photo, bio, college, degree, department, graduation year, skills, interests, and each verified project with its challenge title, organization, category, difficulty, score and reviewer feedback.</p>
          <p className="mt-1 font-semibold">Never public: your email, applications, drafts and unverified work.</p>
        </div>
        {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
        <button className="btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
      </form>
      {profile.is_public && url && (
        <div className="space-y-3 rounded-2xl border border-teal-200 bg-teal-50 p-5">
          <p className="break-all text-sm font-semibold text-teal-900">{url}</p>
          <div className="flex flex-wrap gap-2">
            <button onClick={copy} className="btn-outline !py-1.5"><Copy size={15} /> Copy link</button>
            <Link to={`/passport/${profile.public_slug}`} className="btn-primary !py-1.5"><Eye size={15} /> View public page</Link>
            <a href={`https://wa.me/?text=${encodeURIComponent('My SkillBridge Skill Passport: ' + url)}`} target="_blank" rel="noopener noreferrer" className="btn-outline !py-1.5"><ExternalLink size={15} /> Share on WhatsApp</a>
          </div>
        </div>
      )}
    </div>
  )
}
