import React from "react";
import Button from "../../../shared/ui/Button";
import { color } from "../../../shared/styles/tokens";

// Food emojis from the product feedback (Comm.md), shown as a tilted band.
const FOOD = ["🍳", "🍔", "🌮", "🍣", "🥩", "🥞", "🍕", "🍜", "🍰", "🍪"];

// ── WelcomePage ──────────────────────────────────────────────────────────────
// Centered entry screen (Comm.md: "centrar todo", "incorporar todo en medio",
// "color primario dorado", "inclinado"). Lets the visitor pick an account type
// or jump to sign-in.
export default function WelcomePage({ onChooseUser, onChooseBusiness, onLogin }) {
  return (
    <div style={{ animation: "fadeIn .4s ease", textAlign: "center" }}>
      {/* Tilted food band */}
      <div style={{ display: "flex", justifyContent: "center", gap: 4, flexWrap: "wrap", transform: "rotate(-6deg)", margin: "4px 0 22px", opacity: 0.95 }}>
        {FOOD.map((e, i) => (
          <span key={i} style={{ fontSize: 26, lineHeight: 1.1 }}>{e}</span>
        ))}
      </div>

      <div style={{ marginBottom: 26 }}>
        <div style={{ fontWeight: 900, fontSize: 26, color: color.ink, marginBottom: 6 }}>¡Bienvenido! 👋</div>
        <div style={{ fontSize: 14, color: color.muted, lineHeight: 1.6 }}>Elige cómo quieres unirte a Bonoro</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 22, textAlign: "left" }}>
        <button
          onClick={onChooseUser}
          style={{ background: "#fff", border: `2px solid ${color.line}`, borderRadius: 20, padding: 20, cursor: "pointer", display: "flex", alignItems: "center", gap: 16 }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1, flexShrink: 0 }}>
            <div style={{ fontSize: 26, lineHeight: 1 }}>👶🏻🧒🏽</div>
            <div style={{ fontSize: 26, lineHeight: 1 }}>👩🏼👴🏼</div>
          </div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 16, color: color.ink, marginBottom: 3 }}>Usuario</div>
            <div style={{ fontSize: 12, color: color.muted, lineHeight: 1.4 }}>Descubre las mejores promociones de lugares cerca de ti</div>
          </div>
          <span style={{ marginLeft: "auto", fontSize: 20, color: "#CCC" }}>›</span>
        </button>

        <button
          onClick={onChooseBusiness}
          style={{ background: color.goldTint, border: `2px solid ${color.goldLight}`, borderRadius: 20, padding: 20, cursor: "pointer", display: "flex", alignItems: "center", gap: 16 }}
        >
          <div style={{ fontSize: 46, flexShrink: 0 }}>🍽️</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 16, color: color.ink, marginBottom: 3 }}>Negocio</div>
            <div style={{ fontSize: 12, color: color.muted, lineHeight: 1.4 }}>Publica tus promociones y atrae más clientes a tu negocio</div>
          </div>
          <span style={{ marginLeft: "auto", fontSize: 20, color: color.gold, flexShrink: 0 }}>›</span>
        </button>
      </div>

      <button
        onClick={onLogin}
        style={{ background: "none", border: "none", cursor: "pointer", color: color.gold, fontWeight: 800, fontSize: 14, fontFamily: "inherit" }}
      >
        Ya tengo cuenta → Iniciar sesión
      </button>
    </div>
  );
}
