import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isConfigured = Boolean(url && key && !url.includes('YOUR-PROJECT'))
// Only the public anon key is ever used here. Never put the service_role key in this app.
export const supabase = isConfigured ? createClient(url, key) : null
