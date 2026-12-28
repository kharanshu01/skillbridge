import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { supabase, isConfigured } from '../lib/supabase.js'

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

export const dashboardPath = (profile, isAdmin) => (isAdmin ? '/admin' : profile ? `/${profile.role}` : '/login')

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(isConfigured)

  const loadUserData = useCallback(async (user) => {
    if (!user) { setProfile(null); setIsAdmin(false); return }
    const [p, a] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
      supabase.rpc('is_admin'),
    ])
    setProfile(p.data ?? null)
    setIsAdmin(a.data === true)
  }, [])

  useEffect(() => {
    if (!isConfigured) return
    supabase.auth.getSession().then(async ({ data }) => {
      setSession(data.session)
      await loadUserData(data.session?.user)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s)
      setTimeout(() => loadUserData(s?.user), 0) // avoids a known deadlock when calling Supabase inside this callback
    })
    return () => sub.subscription.unsubscribe()
  }, [loadUserData])

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { error }
    await loadUserData(data.user)
    return { error: null }
  }
  const signUp = (email, password, fullName, role) =>
    supabase.auth.signUp({ email, password, options: { data: { full_name: fullName, role }, emailRedirectTo: window.location.origin + '/login' } })
  const signOut = () => supabase.auth.signOut()
  const refreshProfile = () => loadUserData(session?.user)

  return (
    <Ctx.Provider value={{ isConfigured, session, user: session?.user ?? null, profile, isAdmin, loading, signIn, signUp, signOut, refreshProfile }}>
      {children}
    </Ctx.Provider>
  )
}
