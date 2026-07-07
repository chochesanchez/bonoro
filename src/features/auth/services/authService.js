// ── Auth service (the seam) ──────────────────────────────────────────────────
// A single interface the UI depends on. Two interchangeable implementations sit
// behind it — real Supabase email/SMS OTP, and a localStorage demo — so the UI
// never changes when the backend arrives (SWEBOK Software Design → separation of
// concerns; Dependency-Inversion: pages depend on this abstraction, not Supabase).
//
// Interface:
//   providerName                       "supabase" | "demo"
//   getSession()                    →  Promise<Profile|null>
//   onAuthChange(cb)                →  unsubscribe()
//   requestOtp({channel,email,phone,isSignup,metadata})  →  {ok, devCode?, error?}
//   verifyOtp({channel,email,phone,token})               →  {ok, profile?, error?}
//   updateProfile(patch)            →  Promise<Profile|null>
//   signOut()                       →  Promise<void>
import { supabase, isSupabaseConfigured } from "../../../shared/lib/supabaseClient";
import { normalizeProfile } from "../model/profile";
import { OTP_CHANNEL } from "../model/profile";

// ── Demo provider (no backend) ───────────────────────────────────────────────
const DEMO_KEY = "bonoro-user";
const demoListeners = new Set();
let demoPending = null; // { code, channel, email, phone, isSignup, metadata }

function demoRead() {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    return raw ? normalizeProfile(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}
function demoWrite(profile) {
  try {
    localStorage.setItem(DEMO_KEY, JSON.stringify(profile));
  } catch {}
  demoListeners.forEach((cb) => cb(profile));
}
function demoCode() {
  // 6-digit code. Demo only — real codes are generated server-side by Supabase.
  return String(Math.floor(100000 + Math.random() * 900000));
}

const demoProvider = {
  providerName: "demo",
  async getSession() {
    return demoRead();
  },
  onAuthChange(cb) {
    demoListeners.add(cb);
    return () => demoListeners.delete(cb);
  },
  async requestOtp({ channel, email, phone, isSignup, metadata }) {
    if (!isSignup && !demoRead()) {
      return { ok: false, error: "No encontramos una cuenta con esos datos" };
    }
    const code = demoCode();
    demoPending = { code, channel, email, phone, isSignup, metadata };
    console.log("🔐 Código Bonoro (demo):", code);
    return { ok: true, devCode: code };
  },
  async verifyOtp({ token }) {
    if (!demoPending) return { ok: false, error: "Solicita un código primero" };
    if (token !== demoPending.code) {
      return { ok: false, error: "Código incorrecto, inténtalo de nuevo" };
    }
    let profile;
    if (demoPending.isSignup) {
      profile = normalizeProfile({
        ...demoPending.metadata,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      });
      demoWrite(profile);
    } else {
      profile = demoRead();
    }
    demoPending = null;
    return { ok: true, profile };
  },
  async updateProfile(patch) {
    const current = demoRead();
    if (!current) return null;
    const next = { ...current, ...patch };
    demoWrite(next);
    return next;
  },
  async signOut() {
    try {
      localStorage.removeItem(DEMO_KEY);
    } catch {}
    demoPending = null;
    demoListeners.forEach((cb) => cb(null));
  },
};

// ── Supabase provider ────────────────────────────────────────────────────────
function mapSupabaseError(error) {
  if (!error) return "Algo salió mal, inténtalo de nuevo";
  const msg = error.message || "";
  if (/expired|invalid/i.test(msg)) return "Código incorrecto o expirado";
  if (/rate|limit|too many/i.test(msg)) return "Demasiados intentos, espera un momento";
  if (/not.*enabled|provider/i.test(msg)) return "Ese método no está disponible aún";
  return msg;
}

const supabaseProvider = {
  providerName: "supabase",
  async getSession() {
    const { data } = await supabase.auth.getSession();
    return normalizeProfile(data.session?.user);
  },
  onAuthChange(cb) {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      cb(normalizeProfile(session?.user));
    });
    return () => data.subscription.unsubscribe();
  },
  async requestOtp({ channel, email, phone, isSignup, metadata }) {
    const isEmail = channel === OTP_CHANNEL.EMAIL;
    const payload = isEmail
      ? { email: email.trim().toLowerCase() }
      : { phone: phone.replace(/\s/g, "") };
    const { error } = await supabase.auth.signInWithOtp({
      ...payload,
      options: { shouldCreateUser: !!isSignup, data: metadata || undefined },
    });
    if (error) return { ok: false, error: mapSupabaseError(error) };
    return { ok: true }; // no devCode — Supabase delivers it out-of-band
  },
  async verifyOtp({ channel, email, phone, token }) {
    const isEmail = channel === OTP_CHANNEL.EMAIL;
    const args = isEmail
      ? { email: email.trim().toLowerCase(), token, type: "email" }
      : { phone: phone.replace(/\s/g, ""), token, type: "sms" };
    const { data, error } = await supabase.auth.verifyOtp(args);
    if (error) return { ok: false, error: mapSupabaseError(error) };
    return { ok: true, profile: normalizeProfile(data.user) };
  },
  async updateProfile(patch) {
    const { data, error } = await supabase.auth.updateUser({ data: patch });
    if (error) return null;
    return normalizeProfile(data.user);
  },
  async signOut() {
    await supabase.auth.signOut();
  },
};

// ── Export the active provider ───────────────────────────────────────────────
export const authService = isSupabaseConfigured ? supabaseProvider : demoProvider;
export const isDemoAuth = !isSupabaseConfigured;
