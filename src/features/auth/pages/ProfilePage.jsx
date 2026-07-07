import React from "react";
import Button from "../../../shared/ui/Button";
import { color } from "../../../shared/styles/tokens";

function formatDob(dob) {
  if (!dob) return "—";
  const [d, m, y] = dob.split("/");
  if (!d || !m || !y) return dob;
  const date = new Date(`${y}-${m}-${d}T12:00`);
  if (isNaN(date)) return dob;
  return date.toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
}

// ── ProfilePage ──────────────────────────────────────────────────────────────
// Shown when an authenticated user opens the account sheet.
export default function ProfilePage({ profile, onClose, onLogout, showClose = true }) {
  const rows = [
    { icon: "🎂", label: "Fecha de nacimiento", val: formatDob(profile.dob) },
    { icon: "📱", label: "Teléfono", val: profile.phone ? `${profile.countryCode || ""} ${profile.phone}`.trim() : "—" },
    { icon: "⚧️", label: "Género", val: profile.gender || "—" },
  ];
  const initial = (profile.name || profile.email || "B")[0].toUpperCase();

  return (
    <div style={{ animation: "fadeIn .3s ease" }}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ width: 76, height: 76, borderRadius: "50%", background: `linear-gradient(135deg, ${color.goldLight}, ${color.goldDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, margin: "0 auto 12px", boxShadow: "0 4px 20px rgba(184,137,42,.3)", fontWeight: 900, color: "#fff" }}>
          {initial}
        </div>
        <div style={{ fontWeight: 900, fontSize: 20, color: color.ink }}>
          {[profile.name, profile.lastName, profile.lastName2].filter(Boolean).join(" ")}
        </div>
        <div style={{ fontSize: 12, color: color.muted, marginTop: 2 }}>{profile.email}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {rows.map((it) => (
          <div key={it.label} style={{ display: "flex", gap: 12, alignItems: "center", background: color.field, borderRadius: 14, padding: "12px 16px" }}>
            <span style={{ fontSize: 20 }}>{it.icon}</span>
            <div>
              <div style={{ fontSize: 10, color: color.faint, fontWeight: 800, letterSpacing: 0.5 }}>{it.label.toUpperCase()}</div>
              <div style={{ fontSize: 13, color: color.ink, fontWeight: 700, marginTop: 1 }}>{it.val}</div>
            </div>
          </div>
        ))}
      </div>

      {showClose && <Button onClick={onClose}>Cerrar</Button>}
      <Button variant="secondary" onClick={onLogout} style={{ marginTop: 10, color: color.danger, borderColor: color.danger }}>
        Cerrar sesión
      </Button>
    </div>
  );
}
