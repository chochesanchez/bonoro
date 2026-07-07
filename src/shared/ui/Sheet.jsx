import React from "react";
import { color } from "../styles/tokens";

// ── Sheet ────────────────────────────────────────────────────────────────────
// Two presentations of the same content container:
//   • variant="modal"    → dismissible bottom sheet (tap backdrop to close)
//   • variant="inline"   → plain block, for the full-screen onboarding gate
// Extracted from the ad-hoc `W(...)` wrappers that were duplicated inside
// UserPanel and Dashboard.
export default function Sheet({ variant = "modal", onClose, children }) {
  if (variant === "inline") return <>{children}</>;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.5)",
        zIndex: 300,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        style={{
          background: color.surface,
          borderRadius: "24px 24px 0 0",
          width: "100%",
          maxWidth: 430,
          maxHeight: "92vh",
          overflowY: "auto",
          padding: "24px 24px 40px",
          animation: "slideUp .3s ease",
        }}
      >
        <div style={{ width: 40, height: 4, borderRadius: 2, background: color.line, margin: "0 auto 20px" }} />
        {children}
      </div>
    </div>
  );
}
