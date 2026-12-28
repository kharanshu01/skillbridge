import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabase.js'
import { useAuth } from '../context/AuthContext.jsx'

export function useMyInstitution() {
  const { user } = useAuth()
  const [state, setState] = useState({ inst: null, loading: true, error: '' })
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('institutions').select('*').eq('owner_id', user.id).maybeSingle()
    setState({ inst: data, loading: false, error: error?.message || '' })
  }, [user.id])
  useEffect(() => { load() }, [load])
  return { ...state, reload: load }
}
