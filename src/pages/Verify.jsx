import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BadgeCheck, XCircle } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { supabase } from '../lib/supabase.js'
import { formatDate } from '../data/challenges.js'

export default function Verify() {
  const { id } = useParams()
  const [d, setD] = useState(undefined)
  useEffect(() => {
    supabase.rpc('verify_certificate', { p_id: id }).then(({ data, error }) => setD(error ? null : data))
  }, [id])

  return (
    <div className="container-page max-w-xl py-16">
      <Seo title="Verify certificate | SkillBridge" />
      {d === undefined ? <p className="text-center text-muted">Checking…</p> : d ? (
        <div className="rounded-3xl border border-teal-200 bg-white p-8 text-center shadow-sm">
          <BadgeCheck className="mx-auto text-accent" size={48} />
          <h1 className="mt-3 text-2xl font-extrabold">Certificate is valid</h1>
          <dl className="mt-6 space-y-3 text-left text-sm">
            {[['Awarded to', d.student_name], ['Project', d.title], ['Category', `${d.category} · ${d.difficulty}`], ['Verified by', d.organization], ['Verified on', formatDate(d.verified_on)]].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-slate-100 pb-2"><dt className="text-muted">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>
            ))}
          </dl>
        </div>
      ) : (
        <div className="rounded-3xl border border-rose-200 bg-white p-8 text-center">
          <XCircle className="mx-auto text-rose-600" size={48} />
          <h1 className="mt-3 text-2xl font-extrabold">Certificate not found</h1>
          <p className="mt-2 text-sm text-muted">This link is incorrect, or the certificate is not valid.</p>
        </div>
      )}
      <p className="mt-6 text-center text-sm"><Link to="/" className="text-primary underline">Go to SkillBridge</Link></p>
    </div>
  )
}
