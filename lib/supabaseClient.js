import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ahvvlcbcburuuekolaxm.supabase.co'
const supabaseKey = 'sb_publishable_e5aZmluEQmsCU2llKT0tSQ_H0lDYsIm'
export const supabase = createClient(supabaseUrl, supabaseKey)