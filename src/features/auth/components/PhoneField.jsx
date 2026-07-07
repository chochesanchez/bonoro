import React from "react";
import Field from "../../../shared/ui/Field";
import { inputStyle } from "../../../shared/styles/tokens";
import { COUNTRY_CODES, SEPARATOR } from "../model/countries";

// ── PhoneField ───────────────────────────────────────────────────────────────
// Country dialing code + national number, wrapped in the shared Field so it
// gets the same label/error treatment as every other input.
export default function PhoneField({ countryCode, phone, onCountryCode, onPhone, error, required }) {
  return (
    <Field label="TELÉFONO" required={required} error={error}>
      <div style={{ display: "flex", gap: 8 }}>
        <select
          aria-label="Código de país"
          value={countryCode || "+52"}
          onChange={(e) => onCountryCode(e.target.value)}
          style={{ ...inputStyle, width: "auto", flexShrink: 0, paddingRight: 8, cursor: "pointer", fontWeight: 700 }}
        >
          {COUNTRY_CODES.map((c) =>
            c.code === SEPARATOR ? (
              <option key="sep" disabled>──────────</option>
            ) : (
              <option key={c.code + c.name} value={c.code}>
                {c.flag} {c.code} {c.name}
              </option>
            )
          )}
        </select>
        <input
          aria-label="Número de teléfono"
          value={phone}
          onChange={(e) => onPhone(e.target.value.replace(/[^\d]/g, ""))}
          style={{ ...inputStyle, flex: 1 }}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="10 dígitos"
        />
      </div>
    </Field>
  );
}
