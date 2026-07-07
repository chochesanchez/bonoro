import React from "react";
import Button from "../../../shared/ui/Button";
import { color } from "../../../shared/styles/tokens";

// ── LocationPage ─────────────────────────────────────────────────────────────
// Optional GPS step after sign-up. Skippable so a denied permission never traps
// the user (ISO 9241-210 → user control and freedom).
export default function LocationPage({ onUseLocation, onSkip, locating }) {
  if (locating) {
    return (
      <div style={{ textAlign: "center", padding: "40px 0" }}>
        <div style={{ fontSize: 48, marginBottom: 12, animation: "pulse 1s infinite" }}>📡</div>
        <div style={{ fontWeight: 800, color: color.ink, fontSize: 16 }}>Detectando tu ubicación…</div>
      </div>
    );
  }
  return (
    <div style={{ textAlign: "center", padding: "8px 0", animation: "fadeIn .4s ease" }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>📍</div>
      <div style={{ fontWeight: 900, fontSize: 22, color: color.ink, marginBottom: 8 }}>¿Dónde estás ahora?</div>
      <div style={{ fontSize: 13, color: color.muted, lineHeight: 1.6, marginBottom: 28, padding: "0 8px" }}>
        Comparte tu ubicación para ver los restaurantes con promos más cerca de ti — aunque no estés en tu ciudad habitual.
      </div>
      <Button onClick={onUseLocation}>📍 Usar mi ubicación actual</Button>
      <Button variant="secondary" onClick={onSkip} style={{ marginTop: 12 }}>Ahora no, usar mi ciudad registrada</Button>
    </div>
  );
}
