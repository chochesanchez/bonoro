import React from "react";

// ── Bonoro wordmark ──────────────────────────────────────────────────────────
// Moved out of App.jsx unchanged so both the app shell and the auth flow share
// one logo component.
export default function Logo({ size = 40, textSize = 22, textColor = "#1A1A2E", showText = true }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: size, height: size, flexShrink: 0 }}>
        <defs>
          <linearGradient id="bGradL" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#B8892A" />
            <stop offset="100%" stopColor="#F2D45C" />
          </linearGradient>
          <filter id="gsL">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#7A5500" floodOpacity="0.28" />
          </filter>
        </defs>
        <circle cx="20" cy="20" r="18" fill="url(#bGradL)" filter="url(#gsL)" />
        <line x1="9" y1="5" x2="9" y2="10" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="13" y1="5" x2="13" y2="10" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="17" y1="5" x2="17" y2="10" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M9 10 Q9 13 13 13" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M17 10 Q17 13 13 13" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
        <line x1="13" y1="13" x2="13" y2="35" stroke="white" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M13 13 L24 13 Q29 13 29 19 Q29 25 13 25" stroke="white" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" fill="none" />
        <path d="M13 25 L25 25 Q31 25 31 30 Q31 35 13 35" stroke="white" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" fill="none" />
      </svg>
      {showText && (
        <span style={{ fontWeight: 900, fontSize: textSize, color: textColor, letterSpacing: -0.5 }}>
          Bon<span style={{ color: "#C9A84C" }}>oro</span>
        </span>
      )}
    </div>
  );
}
