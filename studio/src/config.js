// RoarSet signs in with the Roar Account (Alex, 12 Dec 2026), so it talks to RoarMe's Supabase project, where the
// accounts live; its own data is the roarset_* tables there (studio/supabase/schema.sql). The publishable key is
// public by design. Empty both to run the browser-only preview (the tests do: VITE_RS_LOCAL=1).
const local = !!import.meta.env.VITE_RS_LOCAL
export const SUPABASE_URL = local ? '' : 'https://bzmjhbnwhdwmncxkqkdl.supabase.co'
export const SUPABASE_KEY = local ? '' : 'sb_publishable_7mQ3e0NH5lCmdoIKx2-FUA_EgCoXx9X'
