import React, { useId } from "react";
import { inputStyle, inputInvalid, color } from "../styles/tokens";

// ── Field ────────────────────────────────────────────────────────────────────
// Labeled input with an associated error message. The label is a real <label>
// bound via htmlFor, and the error is wired through aria-describedby +
// aria-invalid so screen readers announce it (ISO 9241-171 / WCAG 3.3.1).
export default function Field({
  label,
  required = false,
  error,
  hint,
  id,
  inputStyle: inputStyleOverride,
  children, // optional custom control (e.g. PhoneField); replaces the <input>
  ...inputProps
}) {
  const autoId = useId();
  const fieldId = id || autoId;
  const errId = `${fieldId}-err`;

  return (
    <div>
      {label && (
        <label
          htmlFor={fieldId}
          style={{ display: "block", fontSize: 11, color: color.faint, fontWeight: 800, letterSpacing: 0.6, marginBottom: 7 }}
        >
          {label}
          {required && " *"}
        </label>
      )}
      {children ?? (
        <input
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          style={{ ...inputStyle, ...(error ? inputInvalid : null), ...inputStyleOverride }}
          {...inputProps}
        />
      )}
      {hint && !error && (
        <div style={{ fontSize: 11, color: color.faint, marginTop: 5 }}>{hint}</div>
      )}
      {error && (
        <div id={errId} role="alert" style={{ fontSize: 11.5, color: color.danger, fontWeight: 700, marginTop: 5 }}>
          {error}
        </div>
      )}
    </div>
  );
}
