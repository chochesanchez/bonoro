import React from "react";
import Button from "../../../shared/ui/Button";
import Field from "../../../shared/ui/Field";
import PhoneField from "../components/PhoneField";
import DateOfBirthField from "../components/DateOfBirthField";
import { color } from "../../../shared/styles/tokens";

const GENDERS = [
  { v: "Hombre", i: "👨🏻" },
  { v: "Mujer", i: "👩🏻" },
  { v: "Otro", i: "🧑🏻" },
];

// ── RegisterPage ─────────────────────────────────────────────────────────────
// Collects personal data with per-field, inline validation errors
// (REQ-AUTH-01..05). Passwordless — identity is confirmed by OTP next.
export default function RegisterPage({ form, errors, formError, onChange, onSubmit, onBack, submitting }) {
  return (
    <div style={{ animation: "fadeIn .3s ease" }}>
      <Button variant="back" onClick={onBack}>← Volver</Button>

      <div style={{ marginBottom: 20 }}>
        <div style={{ fontWeight: 900, fontSize: 22, color: color.ink, marginBottom: 4 }}>Crear cuenta</div>
        <div style={{ fontSize: 13, color: color.muted }}>Solo toma un momento, sin contraseñas 🎉</div>
      </div>

      {formError && (
        <div role="alert" style={{ background: color.dangerBg, border: `1.5px solid ${color.dangerLine}`, borderRadius: 12, padding: "10px 14px", fontSize: 12, color: color.danger, fontWeight: 700, marginBottom: 14 }}>
          ⚠️ {formError}
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="NOMBRE" required error={errors.name} value={form.name}
          autoComplete="given-name" onChange={(e) => onChange("name", e.target.value)} />

        <Field label="APELLIDOS" required error={errors.lastName} value={form.lastName}
          autoComplete="family-name" onChange={(e) => onChange("lastName", e.target.value)} />

        <DateOfBirthField required value={form.dob} error={errors.dob}
          onChange={(v) => onChange("dob", v)} />

        <div>
          <div style={{ fontSize: 11, color: color.faint, fontWeight: 800, letterSpacing: 0.6, marginBottom: 7 }}>GÉNERO</div>
          <div style={{ display: "flex", gap: 8 }}>
            {GENDERS.map((g) => (
              <button key={g.v} onClick={() => onChange("gender", g.v)}
                style={{ flex: 1, padding: "10px 4px", borderRadius: 14, border: `2px solid ${form.gender === g.v ? color.gold : color.line}`, background: form.gender === g.v ? color.goldTint : "#fff", fontSize: 12, fontWeight: 700, color: form.gender === g.v ? color.goldDark : "#555", cursor: "pointer" }}>
                <span style={{ fontSize: 20, display: "block", marginBottom: 2 }}>{g.i}</span>
                {g.v}
              </button>
            ))}
          </div>
        </div>

        <div style={{ height: 1, background: "#F0F0F0", margin: "4px 0" }} />

        <PhoneField required countryCode={form.countryCode} phone={form.phone} error={errors.phone}
          onCountryCode={(v) => onChange("countryCode", v)} onPhone={(v) => onChange("phone", v)} />

        <Field label="CORREO ELECTRÓNICO" required error={errors.email} value={form.email}
          type="email" autoComplete="email" inputMode="email"
          onChange={(e) => onChange("email", e.target.value)} />

        <Button onClick={onSubmit} loading={submitting} loadingText="Enviando código…">Continuar →</Button>

        <p style={{ fontSize: 11, color: color.faint, textAlign: "center", margin: 0, lineHeight: 1.6 }}>
          Al registrarte aceptas nuestros Términos de Uso y Política de Privacidad.
        </p>
      </div>
    </div>
  );
}
