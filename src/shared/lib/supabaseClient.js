// ── Supabase client ──────────────────────────────────────────────────────────
// The client is created only when both env vars are present. When they are not,
// `supabase` is null and the app falls back to the demo auth provider, so the
// project stays runnable before the Supabase project exists (ISO/IEC 25010 →
// Reliability / fault tolerance).
//
// Set the values in `.env` (see `.env.example`).
import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: {
        persistSession: true, // keep the user signed in across launches
        autoRefreshToken: true,
        detectSessionInUrl: false, // we use 6-digit OTP codes, not magic-link redirects
      },
    })
  : null;
