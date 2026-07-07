// ── Auth validation ──────────────────────────────────────────────────────────
// Pure, side-effect-free predicates. Each maps to a numbered requirement so the
// acceptance criteria are executable, not just prose (ISO/IEC/IEEE 29148 §9.5.3;
// SWEBOK Software Construction → construction for verification).
//
// Requirements traceability:
//   REQ-AUTH-01  Name and first surname are mandatory, ≥ 2 chars.
//   REQ-AUTH-02  Email must be a syntactically valid address.
//   REQ-AUTH-03  Phone must hold 10–15 digits (E.164 national number range).
//   REQ-AUTH-04  Date of birth must be a real calendar date, not in the future.
//   REQ-AUTH-05  The account holder must be ≥ 13 years old.
//   REQ-AUTH-06  The OTP is exactly 6 digits.
//   REQ-AUTH-07  Registration blocks until 01–05 all pass, with per-field errors.

const DIGITS = /\D/g;

/** REQ-AUTH-01 */
export function validateName(value) {
  return typeof value === "string" && value.trim().length >= 2;
}

/** REQ-AUTH-02 — pragmatic RFC-5322 subset, good enough for UI gating. */
export function validateEmail(value) {
  if (typeof value !== "string") return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/** REQ-AUTH-03 */
export function validatePhone(value) {
  const digits = String(value || "").replace(DIGITS, "");
  return digits.length >= 10 && digits.length <= 15;
}

/**
 * REQ-AUTH-04 / REQ-AUTH-05
 * Parses "DD/MM/AAAA" and validates the calendar date and minimum age.
 * @returns {{ valid: boolean, date: Date|null, age: number|null, reason: string }}
 */
export function validateDob(value, minAge = 13) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(value || "").trim());
  if (!m) return { valid: false, date: null, age: null, reason: "format" };
  const day = +m[1], month = +m[2], year = +m[3];
  const date = new Date(year, month - 1, day);
  const realDate =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;
  if (!realDate) return { valid: false, date: null, age: null, reason: "invalid" };

  const today = new Date();
  if (date > today) return { valid: false, date, age: null, reason: "future" };

  let age = today.getFullYear() - year;
  const hadBirthday =
    today.getMonth() > month - 1 ||
    (today.getMonth() === month - 1 && today.getDate() >= day);
  if (!hadBirthday) age -= 1;
  if (age < minAge) return { valid: false, date, age, reason: "underage" };

  return { valid: true, date, age, reason: "" };
}

/** REQ-AUTH-06 */
export function validateOtp(value) {
  return /^\d{6}$/.test(String(value || ""));
}

const DOB_MESSAGES = {
  format: "Usa el formato DD/MM/AAAA",
  invalid: "Esa fecha no existe",
  future: "La fecha no puede ser futura",
  underage: "Debes ser mayor de 13 años",
};

/**
 * REQ-AUTH-07 — validate the whole registration form at once.
 * @returns {{ valid: boolean, errors: Record<string,string> }}
 */
export function validateRegistration(form) {
  const errors = {};
  if (!validateName(form.name)) errors.name = "Ingresa tu nombre";
  if (!validateName(form.lastName)) errors.lastName = "Ingresa tus apellidos";
  const dob = validateDob(form.dob);
  if (!dob.valid) errors.dob = DOB_MESSAGES[dob.reason] || "Fecha inválida";
  if (!validatePhone(form.phone)) errors.phone = "Teléfono de 10 dígitos";
  if (!validateEmail(form.email)) errors.email = "Correo electrónico inválido";
  return { valid: Object.keys(errors).length === 0, errors };
}
