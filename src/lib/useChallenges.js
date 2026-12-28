import { useEffect, useState } from 'react'
import { supabase, isConfigured } from './supabase.js'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function fromRow(r) {
  return {
    id: r.id, title: r.title, category: r.category, difficulty: r.difficulty,
    summary: r.summary || (r.description || '').slice(0, 140),
    description: r.description, requirements: r.requirements || [], deliverables: r.deliverables || [], skills: r.skills || [],
    deadline: r.deadline, organization: r.organizations?.name || 'Organization', organizationAbout: r.organizations?.description || '',
    organizationWebsite: r.organizations?.website || '', status: r.status,
  }
}

export function useChallenges() {
  const [state, setState] = useState({ items: [], loading: isConfigured, error: '' })
  useEffect(() => {
    if (!isConfigured) return
    supabase.from('challenges').select('*, organizations(name, description, website)').eq('status', 'published').order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) setState({ items: [], loading: false, error: 'Could not load challenges: ' + error.message })
        else setState({ items: (data || []).map(fromRow), loading: false, error: '' })
      })
  }, [])
  return state
}

export function useChallenge(id) {
  const valid = isConfigured && UUID.test(id)
  const [state, setState] = useState({ challenge: null, loading: valid })
  useEffect(() => {
    if (!valid) return
    supabase.from('challenges').select('*, organizations(name, description, website)').eq('id', id).maybeSingle()
      .then(({ data }) => setState({ challenge: data ? fromRow(data) : null, loading: false }))
  }, [id, valid])
  return state
}
