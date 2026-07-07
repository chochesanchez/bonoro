import React from "react";
import { btnPrimary, btnSecondary, btnBack } from "../styles/tokens";

// ── Button ───────────────────────────────────────────────────────────────────
// variant: "primary" | "secondary" | "back"
// Disabled state is dimmed and non-interactive (accessibility: real <button>
// disabled attribute, not just visual — ISO 9241-171 keyboard operability).
export default function Button({
  variant = "primary",
  disabled = false,
  loading = false,
  loadingText,
  children,
  style,
  ...rest
}) {
  const base =
    variant === "secondary" ? btnSecondary : variant === "back" ? btnBack : btnPrimary;
  const isDisabled = disabled || loading;
  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...base,
        ...(isDisabled && variant !== "back" ? { opacity: 0.55, cursor: "not-allowed" } : null),
        ...style,
      }}
      {...rest}
    >
      {loading && loadingText ? loadingText : children}
    </button>
  );
}
