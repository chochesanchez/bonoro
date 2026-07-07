// ── Profile domain model ─────────────────────────────────────────────────────
// One canonical shape for an authenticated account, regardless of whether it
// came from Supabase (user_metadata) or the demo provider (localStorage).

export const ACCOUNT_TYPE = { USER: "user", RESTAURANT: "restaurant" };

export const OTP_CHANNEL = { EMAIL: "email", SMS: "sms" };

/** Empty registration form (single source of truth for RegisterPage state). */
export const emptyRegistration = () => ({
  accountType: ACCOUNT_TYPE.USER,
  name: "",
  lastName: "",
  lastName2: "",
  dob: "",
  gender: "",
  countryCode: "+52",
  phone: "",
  email: "",
  cityId: "",
});

/**
 * Normalize any raw source into the canonical profile shape.
 * Accepts a Supabase user object, a stored demo profile, or a plain form.
 */
export function normalizeProfile(raw) {
  if (!raw) return null;
  const meta = raw.user_metadata || raw.metadata || raw; // supabase | demo | form
  return {
    id: raw.id ?? meta.id ?? null,
    accountType: meta.accountType || ACCOUNT_TYPE.USER,
    name: meta.name || "",
    lastName: meta.lastName || "",
    lastName2: meta.lastName2 || "",
    dob: meta.dob || "",
    gender: meta.gender || "",
    countryCode: meta.countryCode || "+52",
    phone: meta.phone || raw.phone || "",
    email: meta.email || raw.email || "",
    cityId: meta.cityId || "",
    createdAt: raw.created_at || meta.createdAt || null,
  };
}

/** The subset written to Supabase user_metadata / the demo store on signup. */
export function toMetadata(form) {
  return {
    accountType: form.accountType || ACCOUNT_TYPE.USER,
    name: form.name?.trim() || "",
    lastName: form.lastName?.trim() || "",
    lastName2: form.lastName2?.trim() || "",
    dob: form.dob || "",
    gender: form.gender || "",
    countryCode: form.countryCode || "+52",
    phone: form.phone?.trim() || "",
    email: form.email?.trim().toLowerCase() || "",
    cityId: form.cityId || "",
  };
}
