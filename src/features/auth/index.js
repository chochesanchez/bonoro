// ── auth feature · public API ────────────────────────────────────────────────
// The rest of the app imports only from here, never from internal files.
export { default as AuthFlow } from "./AuthFlow";
export { authService, isDemoAuth } from "./services/authService";
export { ACCOUNT_TYPE } from "./model/profile";
