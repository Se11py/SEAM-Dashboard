import { createClient } from '@supabase/supabase-js'

function getEnv(key: 'SUPABASE_URL' | 'SUPABASE_ANON_KEY'): string {
  if (typeof process !== 'undefined') {
    const envKey = key === 'SUPABASE_URL' ? 'NEXT_PUBLIC_SUPABASE_URL' : 'NEXT_PUBLIC_SUPABASE_ANON_KEY'
    const fromNext = process.env[envKey]
    if (fromNext) return fromNext
  }

  // Fallback for Vite builds
  if (typeof import.meta !== 'undefined' && (import.meta as any).env) {
    const viteKey = key === 'SUPABASE_URL' ? 'VITE_SUPABASE_URL' : 'VITE_SUPABASE_ANON_KEY'
    const fromVite = (import.meta as any).env[viteKey]
    if (fromVite) return fromVite
  }

  return ''
}

const supabaseUrl = getEnv('SUPABASE_URL')
const supabaseAnonKey = getEnv('SUPABASE_ANON_KEY')

export const hasSupabase =
  Boolean(supabaseUrl) &&
  Boolean(supabaseAnonKey)

export const supabase = hasSupabase
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
