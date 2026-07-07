// ── Design tokens ────────────────────────────────────────────────────────────
// Single source of truth for the visual language. The auth module adopts GOLD as
// the primary color (per product feedback in Comm.md: "color primario dorado").
// Migrating the rest of the app to these tokens is the recommended next step.
//
// Ref: ISO/IEC 25010 → Maintainability (modifiability): centralizing style
// decisions removes the magic-value duplication scattered through App.jsx.

export const color = {
  // Brand · gold
  gold:      "#D4A017",
  goldDark:  "#B8892A",
  goldLight: "#F2D45C",
  goldTint:  "#FBF5E0",
  // Neutrals
  ink:       "#1A1A2E",
  brown:     "#3D2E1E",
  bg:        "#F7F8FC",
  surface:   "#FFFFFF",
  field:     "#F8F9FA",
  line:      "#E8E8E8",
  muted:     "#888888",
  faint:     "#AAAAAA",
  // Feedback
  danger:    "#C0392B",
  dangerBg:  "#FFF0EB",
  dangerLine:"#FFB899",
  success:   "#1D9E75",
  successBg: "#E1F5EE",
};

export const radius = { sm: 10, md: 14, lg: 18, xl: 24, pill: 999 };

// 4-pt spacing scale
export const space = (n) => n * 4;

export const font =
  "'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

// ── Base component styles ────────────────────────────────────────────────────
export const inputStyle = {
  background: color.field,
  border: `2px solid #F0F0F0`,
  borderRadius: radius.md,
  padding: "13px 16px",
  fontSize: 14,
  fontWeight: 600,
  color: color.ink,
  outline: "none",
  width: "100%",
  fontFamily: "inherit",
};

export const inputInvalid = {
  borderColor: color.dangerLine,
  background: color.dangerBg,
};

export const btnPrimary = {
  background: `linear-gradient(135deg, ${color.goldDark}, ${color.goldLight})`,
  color: "#fff",
  border: "none",
  borderRadius: radius.md,
  padding: "15px 0",
  fontSize: 15,
  fontWeight: 800,
  cursor: "pointer",
  width: "100%",
  fontFamily: "inherit",
  boxShadow: `0 6px 20px rgba(184,137,42,.35)`,
};

export const btnSecondary = {
  background: "#fff",
  color: color.ink,
  border: `2px solid ${color.line}`,
  borderRadius: radius.md,
  padding: "13px 0",
  fontSize: 14,
  fontWeight: 700,
  cursor: "pointer",
  width: "100%",
  fontFamily: "inherit",
};

export const btnBack = {
  background: "none",
  border: "none",
  cursor: "pointer",
  color: "#666",
  fontSize: 14,
  fontWeight: 600,
  marginBottom: 20,
  padding: 0,
  display: "flex",
  alignItems: "center",
  gap: 6,
  fontFamily: "inherit",
};
