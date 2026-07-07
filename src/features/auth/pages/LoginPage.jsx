import React from "react";
import Button from "../../../shared/ui/Button";
import Field from "../../../shared/ui/Field";
import { color } from "../../../shared/styles/tokens";

// ── LoginPage ────────────────────────────────────────────────────────────────
// Returning users enter their email (or phone) and receive an OTP. No password
// (REQ-AUTH: passwordless). Persistent sessions mean this is rarely needed —
// addressing the "inicio de sesión a cada rato" feedback in Comm.md.
export default function LoginPage({ contact, onContact, onSubmit, error, submitting, onBack }) {
  return (
    <div style={{ animation: "fadeIn .3s ease" }}>
      <Button variant="back" onClick={onBack}>← Volver</Button>

      <div style={{ marginBottom: 20 }}>
        <div style={{ fontWeight: 900, fontSize: 22, color: color.ink, marginBottom: 4 }}>Iniciar sesión</div>
        <div style={{ fontSize: 13, color: color.muted }}>Ingresa tu correo o teléfono para recibir tu código</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Field
          label="CORREO O TELÉFONO"
          error={error}
          value={contact}
          onChange={(e) => onContact(e.target.value)}
          placeholder="tucorreo@ejemplo.com"
          autoComplete="email"
          onKeyDown={(e) => e.key === "Enter" && onSubmit()}
        />
        <Button onClick={onSubmit} loading={submitting} loadingText="Enviando código…">Continuar →</Button>
      </div>
    </div>
  );
}
