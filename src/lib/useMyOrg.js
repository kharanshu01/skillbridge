import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabase.js'
import { useAuth } from '../context/AuthContext.jsx'

export function useMyOrg() {
  const { user } = useAuth()
  const [state, setState] = useState({ org: null, loading: true, error: '' })
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('organizations').select('*').eq('owner_id', user.id).maybeSingle()
    setState({ org: data, loading: false, error: error?.message || '' })
  }, [user.id])
  useEffect(() => { load() }, [load])
  return { ...state, reload: load }
}
