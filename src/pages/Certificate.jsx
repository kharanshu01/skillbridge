import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Printer, ArrowLeft } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import Logo from '../components/Logo.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { supabase } from '../lib/supabase.js'
import { formatDate } from '../data/challenges.js'
import { SITE } from '../config/site.js'

export default function Certificate() {
  const { id } = useParams()
  const { profile } = useAuth()
  const [s, setS] = useState(undefined)
  useEffect(() => {
    supabase.from('submissions').select('id,status,student_id,challenges(title,category,difficulty,organizations(name)),reviews(verification_status,reviewed_at)').eq('id', id).maybeSingle()
      .then(({ data }) => setS(data || null))
  }, [id])

  if (s === undefined) return <p className="container-page py-24 text-center text-muted">Loading…</p>
  if (!s || s.status !== 'verified' || s.student_id !== profile.id) {
    return (
      <div className="container-page py-24 text-center">
        <Seo title="Certificate | SkillBridge" />
        <h1 className="text-2xl font-bold">Certificate not available</h1>
        <p className="mt-2 text-muted">Certificates are issued only for your own verified projects.</p>
        <Link to="/student/achievements" className="btn-primary mt-6">Back to achievements</Link>
      </div>
    )
  }
  const verifiedAt = s.reviews.filter((r) => r.verification_status === 'verified').map((r) => r.reviewed_at).sort().pop()
  const c = s.challenges
  const url = `${window.location.origin}/verify/${s.id}`

  return (
    <div className="container-page max-w-5xl py-8">
      <Seo title="Certificate | SkillBridge" />
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link to="/student/achievements" className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink"><ArrowLeft size={16} /> Achievements</Link>
        <div className="flex items-center gap-3">
          <p className="hidden text-xs text-muted sm:block">Click the button, then choose <b>Save as PDF</b> as the destination.</p>
          <button onClick={() => window.print()} className="btn-primary"><Printer size={16} /> Download / Print</button>
        </div>
      </div>

      <div className="cert mx-auto rounded-3xl bg-white p-3 shadow-xl">
        <div className="rounded-2xl border-4 border-double border-primary p-8 text-center sm:p-12">
          <div className="flex justify-center"><Logo /></div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-muted">Certificate of Verified Completion</p>
          <p className="mt-8 text-sm text-slate-600">This certifies that</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">{profile.full_name}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-slate-700">has completed the practical challenge</p>
          <h2 className="mx-auto mt-2 max-w-2xl text-2xl font-bold">{c?.title}</h2>
          <p className="mt-2 text-sm text-slate-600">{c?.category} · {c?.difficulty}</p>
          <p className="mx-auto mt-6 max-w-2xl text-sm text-slate-700">The submitted work was reviewed and verified by <b>{c?.organizations?.name}</b> on <b>{verifiedAt ? formatDate(verifiedAt) : ''}</b>.</p>
          <div className="mt-10 border-t border-slate-200 pt-4 text-xs text-muted">
            <p>Certificate ID: <span className="font-mono">{s.id}</span></p>
            <p className="mt-1">Verify this certificate at <span className="font-semibold text-ink">{url}</span></p>
            <p className="mt-3">Issued through SkillBridge, a venture of {SITE.company}.</p>
          </div>
        </div>
      </div>
      <p className="no-print mt-4 text-center text-xs text-muted">Anyone with the verification link can confirm the certificate. It shows your name, the project, the organization and the date, never your score or email.</p>
    </div>
  )
}
