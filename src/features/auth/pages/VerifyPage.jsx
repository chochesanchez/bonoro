import React from "react";
import Button from "../../../shared/ui/Button";
import OtpInput from "../components/OtpInput";
import { OTP_CHANNEL } from "../model/profile";
import { color } from "../../../shared/styles/tokens";

// ── VerifyPage ───────────────────────────────────────────────────────────────
// One-time-code entry. In demo mode the code is shown on screen; with Supabase
// it is delivered by email/SMS and never surfaced (REQ-AUTH-06).
export default function VerifyPage({
  channel, destination, devCode, value, onChange, onSubmit,
  onResend, resendIn, onSwitchChannel, error, submitting, onBack, isDemo,
}) {
  const isEmail = channel === OTP_CHANNEL.EMAIL;
  return (
    <div style={{ animation: "fadeIn .3s ease" }}>
      <Button variant="back" onClick={onBack}>← Volver</Button>

      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 40, marginBottom: 10 }}>{isEmail ? "📧" : "📱"}</div>
        <div style={{ fontWeight: 900, fontSize: 20, color: color.ink, marginBottom: 6 }}>Ingresa el código</div>
        <div style={{ fontSize: 13, color: color.muted, lineHeight: 1.5 }}>
          Enviamos un código de 6 dígitos a<br />
          <strong style={{ color: color.ink }}>{destination}</strong>
        </div>
        {isDemo && devCode && (
          <div style={{ background: "#F0F9FF", borderRadius: 12, padding: "8px 16px", marginTop: 12, display: "inline-block" }}>
            <span style={{ fontSize: 11, color: "#0C5460", fontWeight: 700 }}>Demo — tu código: </span>
            <span style={{ fontSize: 14, fontWeight: 900, color: "#0C5460", letterSpacing: 2 }}>{devCode}</span>
          </div>
        )}
      </div>

      {error && (
        <div role="alert" style={{ background: color.dangerBg, border: `1.5px solid ${color.dangerLine}`, borderRadius: 12, padding: "10px 14px", fontSize: 12, color: color.danger, fontWeight: 700, marginBottom: 12 }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ marginBottom: 20 }}>
        <OtpInput value={value} onChange={onChange} />
      </div>

      <Button onClick={onSubmit} disabled={value.length < 6} loading={submitting} loadingText="Verificando…" style={{ marginTop: 12 }}>
        Confirmar código ✓
      </Button>

      <div style={{ textAlign: "center", marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
        {resendIn > 0 ? (
          <span style={{ fontSize: 12, color: color.faint, fontWeight: 700 }}>Reenviar en {resendIn}s</span>
        ) : (
          <button onClick={onResend} style={{ background: "none", border: "none", cursor: "pointer", color: color.gold, fontWeight: 800, fontSize: 13, fontFamily: "inherit" }}>
            Reenviar código
          </button>
        )}
        {onSwitchChannel && (
          <button onClick={onSwitchChannel} style={{ background: "none", border: "none", cursor: "pointer", color: color.muted, fontWeight: 700, fontSize: 12, fontFamily: "inherit" }}>
            {isEmail ? "Prefiero recibirlo por SMS 📱" : "Prefiero recibirlo por correo 📧"}
          </button>
        )}
      </div>
    </div>
  );
}
