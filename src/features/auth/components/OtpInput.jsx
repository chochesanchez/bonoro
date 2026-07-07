import React, { useRef } from "react";
import { color } from "../../../shared/styles/tokens";

// ── OtpInput ─────────────────────────────────────────────────────────────────
// Six single-digit boxes bound to one string value. Handles auto-advance,
// backspace-to-previous, and full-code paste. Emits the joined string upward.
export default function OtpInput({ value = "", onChange, length = 6, autoFocus = true }) {
  const refs = useRef([]);

  const setAt = (i, digit) => {
    const arr = value.split("");
    arr[i] = digit;
    onChange(arr.join("").slice(0, length));
  };

  const handleChange = (i, raw) => {
    const digit = raw.replace(/\D/g, "").slice(-1);
    if (!digit) return;
    setAt(i, digit);
    if (i < length - 1) refs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !value[i] && i > 0) {
      setAt(i - 1, "");
      refs.current[i - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    e.preventDefault();
    onChange(pasted);
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
  };

  return (
    <div style={{ display: "flex", gap: 8, justifyContent: "center" }} onPaste={handlePaste}>
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          aria-label={`Dígito ${i + 1}`}
          autoFocus={autoFocus && i === 0}
          value={value[i] || ""}
          inputMode="numeric"
          maxLength={1}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={(e) => e.target.select()}
          style={{
            width: 44,
            height: 54,
            borderRadius: 12,
            border: `2px solid ${value.length === i ? color.gold : value[i] ? color.goldDark : color.line}`,
            textAlign: "center",
            fontSize: 22,
            fontWeight: 900,
            color: color.ink,
            background: value[i] ? color.goldTint : color.field,
            outline: "none",
            transition: "border-color .15s",
            fontFamily: "inherit",
            cursor: "pointer",
          }}
        />
      ))}
    </div>
  );
}
