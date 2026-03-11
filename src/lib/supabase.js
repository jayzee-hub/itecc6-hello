 import { createClient } from '@supabase/supabase-js'

   const supabaseUrl = 'https://dgncheqabimfiknwjsht.supabase.co'
   const supabaseKey = 'sb_publishable_bX6OIE4xfz9mi2GzFuB0bQ_vRzWCwqa'

   export const supabase = createClient(supabaseUrl, supabaseKey)