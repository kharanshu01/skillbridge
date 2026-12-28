import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

// Everything an institution may see, already limited by database security rules to its active students.
export function useInstData(instId) {
  const [d, setD] = useState({ loading: true, error: '', students: [], submissions: [], accepted: [], invited: 0 })
  const load = useCallback(async () => {
    const [m, s, a, i] = await Promise.all([
      supabase.from('institution_memberships').select('id,student_id,profiles(full_name,degree,department,graduation_year)').eq('institution_id', instId).eq('status', 'active'),
      supabase.from('submissions').select('id,student_id,status,submitted_at,challenges(title,deadline)').order('submitted_at', { ascending: false }),
      supabase.from('applications').select('student_id,status,challenges(title,deadline)').eq('status', 'accepted'),
      supabase.from('institution_memberships').select('id', { count: 'exact', head: true }).eq('institution_id', instId).eq('status', 'invited'),
    ])
    setD({ loading: false, error: m.error?.message || s.error?.message || a.error?.message || '', students: m.data || [], submissions: s.data || [], accepted: a.data || [], invited: i.count || 0 })
  }, [instId])
  useEffect(() => { load() }, [load])
  return d
}
