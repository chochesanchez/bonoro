import React from "react";
import Field from "../../../shared/ui/Field";
import { inputStyle, color } from "../../../shared/styles/tokens";

// ── DateOfBirthField ─────────────────────────────────────────────────────────
// Numeric DD/MM/AAAA entry with a fixed template overlay. The real <input> holds
// transparent text (only the caret shows); the overlay renders typed digits over
// the grey template. Value passed up is the formatted "DD/MM/AAAA" string.
const MASK = "DD/MM/AAAA";

function format(digits) {
  const d = digits.slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

export default function DateOfBirthField({ value = "", onChange, error, required }) {
  const digits = value.replace(/\D/g, "");

  const handleKeyDown = (e) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      onChange(format(digits.slice(0, -1)));
    } else if (/^\d$/.test(e.key)) {
      e.preventDefault();
      if (digits.length < 8) onChange(format(digits + e.key));
    }
  };

  return (
    <Field label="FECHA DE NACIMIENTO" required={required} error={error}>
      <div style={{ position: "relative" }}>
        <input
          aria-label="Fecha de nacimiento"
          value={value}
          onKeyDown={handleKeyDown}
          onChange={() => {}}
          inputMode="numeric"
          style={{ ...inputStyle, caretColor: color.gold, color: "transparent", position: "relative", zIndex: 2, background: "transparent", ...(error ? { borderColor: "#FFB899" } : null) }}
        />
        <div
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, padding: "13px 16px", fontSize: 14, fontWeight: 600, borderRadius: 14, pointerEvents: "none", zIndex: 1, display: "flex", alignItems: "center", letterSpacing: 0.5 }}
        >
          {(() => {
            let di = 0;
            return MASK.split("").map((ch, i) => {
              if (ch === "/") return <span key={i} style={{ color: color.faint }}>/</span>;
              if (di < digits.length) return <span key={i} style={{ color: color.ink }}>{digits[di++]}</span>;
              return <span key={i} style={{ color: "#CCCCCC" }}>{ch}</span>;
            });
          })()}
        </div>
      </div>
    </Field>
  );
}
