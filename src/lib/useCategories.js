import { useEffect, useState } from 'react'
import { supabase, isConfigured } from './supabase.js'
import { CATEGORIES } from '../data/challenges.js'

export function useCategories() {
  const [cats, setCats] = useState(CATEGORIES)
  useEffect(() => {
    if (!isConfigured) return
    supabase.from('categories').select('name').eq('active', true).order('name').then(({ data }) => {
      if (data?.length) setCats(data.map((c) => c.name))
    })
  }, [])
  return cats
}
