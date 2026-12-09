import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wyrqoafufaocwkdfbcxg.supabase.co'
const supabaseAnonKey = 'sb_publishable_cZbAj5xTPAlwb8lhxHAeZw_xXPL-asj'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)