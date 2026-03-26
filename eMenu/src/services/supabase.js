import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://djqfjvkewrealyzkcmwn.supabase.co"
const supabaseKey = "sb_publishable_2q0az_wcx4u11x_KN7hAFQ_OYhVRgrK"

const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase