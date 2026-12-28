import { useState } from 'react'
import { Flag } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { supabase } from '../lib/supabase.js'
import { Select, TextArea, Notice } from './Form.jsx'

const REASONS = ['Misleading or fake', 'Inappropriate content', 'Unpaid work abuse', 'Spam', 'Other']

export default function ReportBox({ challengeId }) {
  const { session } = useAuth()
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState(REASONS[0])
  const [details, setDetails] = useState('')
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)
  if (!session) return null

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setMsg(null)
    const { error } = await supabase.from('reports').insert({ reporter_id: session.user.id, target_type: 'challenge', target_id: challengeId, reason, details: details.trim() || null })
    setBusy(false)
    if (error) return setMsg({ kind: 'error', text: error.message })
    setMsg({ kind: 'ok', text: 'Thank you. Our team will review your report.' }); setOpen(false)
  }

  return (
    <div className="border-t border-slate-200 pt-3">
      {msg?.kind === 'ok' && <Notice kind="ok">{msg.text}</Notice>}
      {!open && !msg && <button onClick={() => setOpen(true)} className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-ink"><Flag size={13} /> Report this challenge</button>}
      {open && (
        <form onSubmit={submit} className="space-y-3">
          <Select label="Reason" id="reason" options={REASONS} value={reason} onChange={(e) => setReason(e.target.value)} />
          <TextArea label="Details (optional)" id="rdetails" rows={3} maxLength={2000} value={details} onChange={(e) => setDetails(e.target.value)} />
          {msg?.kind === 'error' && <Notice>{msg.text}</Notice>}
          <div className="flex gap-2"><button className="btn-primary !py-1.5" disabled={busy}>Send report</button><button type="button" className="btn-outline !py-1.5" onClick={() => setOpen(false)}>Cancel</button></div>
        </form>
      )}
    </div>
  )
}
