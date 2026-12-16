import { createClient } from '@supabase/supabase-js'

// These are public client settings. Never put a service_role or secret key here.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://sfdfiimmsozycdjovjnu.supabase.co'
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_5IZteWrl4eJzcMp-Ow6LJQ_mWiIrn5F'

export const supabase = createClient(supabaseUrl, supabasePublishableKey)
