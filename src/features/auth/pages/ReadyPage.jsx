import React from "react";
import Button from "../../../shared/ui/Button";
import { color } from "../../../shared/styles/tokens";

// ── ReadyPage ────────────────────────────────────────────────────────────────
export default function ReadyPage({ name, onDone }) {
  return (
    <div style={{ textAlign: "center", padding: "20px 0", animation: "fadeIn .4s ease" }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
      <div style={{ fontWeight: 900, fontSize: 24, color: color.ink, marginBottom: 8 }}>
        ¡Todo listo{name ? `, ${name}` : ""}!
      </div>
      <div style={{ fontSize: 14, color: color.muted, lineHeight: 1.6, marginBottom: 28 }}>
        Ya puedes ver las mejores promociones de lugares cerca de ti.
      </div>
      <Button onClick={onDone}>Explorar promos 🔥</Button>
    </div>
  );
}
