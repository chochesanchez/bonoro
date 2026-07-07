import React, { useState, useEffect } from "react";
import Sheet from "../../shared/ui/Sheet";
import { authService, isDemoAuth } from "./services/authService";
import { emptyRegistration, toMetadata, ACCOUNT_TYPE, OTP_CHANNEL } from "./model/profile";
import { validateRegistration, validateEmail, validatePhone } from "./model/validation";
import WelcomePage from "./pages/WelcomePage";
import RegisterPage from "./pages/RegisterPage";
import VerifyPage from "./pages/VerifyPage";
import LoginPage from "./pages/LoginPage";
import LocationPage from "./pages/LocationPage";
import ReadyPage from "./pages/ReadyPage";
import ProfilePage from "./pages/ProfilePage";

// ── AuthFlow ─────────────────────────────────────────────────────────────────
// Finite-state controller for the whole auth journey. Pages are presentational;
// all transitions and side effects (via authService) live here.
//
//   welcome → register → verify → location → ready → (enter app)
//   welcome → login    → verify → (enter app)
//   [authenticated] → profile → logout
//
// Props:
//   variant       "inline" (onboarding gate) | "modal" (account sheet)
//   session       current profile or null
//   detectCity    async () => cityId|null   (owned by the app shell)
//   onAuthenticated(profile) · onClose() · onOpenDash()
const RESEND_SECONDS = 30;

export default function AuthFlow({ variant = "modal", session = null, detectCity, onAuthenticated, onClose, onOpenDash }) {
  const [step, setStep] = useState(session ? "profile" : "welcome");
  const [form, setForm] = useState(emptyRegistration);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [otp, setOtp] = useState("");
  const [channel, setChannel] = useState(OTP_CHANNEL.EMAIL);
  const [destination, setDestination] = useState("");
  const [flowMode, setFlowMode] = useState("signup"); // "signup" | "login"
  const [devCode, setDevCode] = useState(null);
  const [loginContact, setLoginContact] = useState("");
  const [resendIn, setResendIn] = useState(0);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [authedProfile, setAuthedProfile] = useState(session);
  const [locating, setLocating] = useState(false);

  // Resend cooldown
  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const sf = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => (e[field] ? { ...e, [field]: undefined } : e));
    setFormError("");
  };

  // ── Signup: request OTP ─────────────────────────────────────────────────────
  const submitRegister = async () => {
    const { valid, errors: fieldErrors } = validateRegistration(form);
    setErrors(fieldErrors);
    if (!valid) return;
    setSubmitting(true);
    setFormError("");
    const res = await authService.requestOtp({
      channel: OTP_CHANNEL.EMAIL,
      email: form.email,
      phone: form.phone,
      isSignup: true,
      metadata: toMetadata(form),
    });
    setSubmitting(false);
    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    setFlowMode("signup");
    setChannel(OTP_CHANNEL.EMAIL);
    setDestination(form.email);
    setDevCode(res.devCode || null);
    setOtp("");
    setError("");
    setResendIn(RESEND_SECONDS);
    setStep("verify");
  };

  // ── Login: request OTP ──────────────────────────────────────────────────────
  const submitLogin = async () => {
    const contact = loginContact.trim();
    const isEmail = contact.includes("@");
    if (isEmail ? !validateEmail(contact) : !validatePhone(contact)) {
      setError("Ingresa un correo o teléfono válido");
      return;
    }
    setSubmitting(true);
    setError("");
    const ch = isEmail ? OTP_CHANNEL.EMAIL : OTP_CHANNEL.SMS;
    const res = await authService.requestOtp({
      channel: ch,
      email: isEmail ? contact : "",
      phone: isEmail ? "" : contact,
      isSignup: false,
    });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setFlowMode("login");
    setChannel(ch);
    setDestination(contact);
    setDevCode(res.devCode || null);
    setOtp("");
    setResendIn(RESEND_SECONDS);
    setStep("verify");
  };

  // ── Verify OTP ──────────────────────────────────────────────────────────────
  const otpParams = () =>
    flowMode === "signup"
      ? { channel, email: form.email, phone: form.phone }
      : { channel, email: channel === OTP_CHANNEL.EMAIL ? destination : "", phone: channel === OTP_CHANNEL.SMS ? destination : "" };

  const submitVerify = async () => {
    setSubmitting(true);
    setError("");
    const res = await authService.verifyOtp({ ...otpParams(), token: otp });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setAuthedProfile(res.profile);
    if (flowMode === "signup") setStep("location");
    else finish(res.profile);
  };

  const resend = async () => {
    setOtp("");
    setError("");
    const res = await authService.requestOtp({
      channel,
      email: flowMode === "signup" ? form.email : channel === OTP_CHANNEL.EMAIL ? destination : "",
      phone: flowMode === "signup" ? form.phone : channel === OTP_CHANNEL.SMS ? destination : "",
      isSignup: flowMode === "signup",
    });
    if (res.ok) {
      setDevCode(res.devCode || null);
      setResendIn(RESEND_SECONDS);
    } else {
      setError(res.error);
    }
  };

  // Signup-only: switch delivery channel (email ↔ SMS) using the collected data.
  const switchChannel = async () => {
    const next = channel === OTP_CHANNEL.EMAIL ? OTP_CHANNEL.SMS : OTP_CHANNEL.EMAIL;
    setChannel(next);
    setOtp("");
    setError("");
    const res = await authService.requestOtp({
      channel: next,
      email: form.email,
      phone: form.phone,
      isSignup: true,
      metadata: toMetadata(form),
    });
    if (res.ok) {
      setDestination(next === OTP_CHANNEL.EMAIL ? form.email : `${form.countryCode} ${form.phone}`);
      setDevCode(res.devCode || null);
      setResendIn(RESEND_SECONDS);
    } else {
      setError(res.error);
    }
  };

  // ── Location ────────────────────────────────────────────────────────────────
  const useLocation = async () => {
    setLocating(true);
    let cityId = null;
    try {
      cityId = detectCity ? await detectCity() : null;
    } catch {
      cityId = null;
    }
    const updated = (await authService.updateProfile({ cityId: cityId || authedProfile?.cityId || "mty" })) || authedProfile;
    setAuthedProfile(updated);
    setLocating(false);
    setStep("ready");
  };

  const finish = (profile) => {
    if (onAuthenticated) onAuthenticated(profile);
    if (variant === "modal" && onClose) onClose();
  };

  const logout = async () => {
    await authService.signOut();
    if (onClose) onClose();
  };

  // ── Render current step ─────────────────────────────────────────────────────
  let content;
  if (step === "welcome") {
    content = (
      <WelcomePage
        onChooseUser={() => { setForm((f) => ({ ...f, accountType: ACCOUNT_TYPE.USER })); setErrors({}); setStep("register"); }}
        onChooseBusiness={() => (onOpenDash ? onOpenDash() : null)}
        onLogin={() => { setError(""); setStep("login"); }}
      />
    );
  } else if (step === "register") {
    content = (
      <RegisterPage form={form} errors={errors} formError={formError} submitting={submitting}
        onChange={sf} onSubmit={submitRegister} onBack={() => setStep("welcome")} />
    );
  } else if (step === "login") {
    content = (
      <LoginPage contact={loginContact} onContact={(v) => { setLoginContact(v); setError(""); }}
        onSubmit={submitLogin} error={error} submitting={submitting} onBack={() => { setError(""); setStep("welcome"); }} />
    );
  } else if (step === "verify") {
    content = (
      <VerifyPage
        channel={channel} destination={destination} devCode={devCode} isDemo={isDemoAuth}
        value={otp} onChange={setOtp} onSubmit={submitVerify}
        onResend={resend} resendIn={resendIn}
        onSwitchChannel={flowMode === "signup" ? switchChannel : null}
        error={error} submitting={submitting}
        onBack={() => { setError(""); setStep(flowMode === "signup" ? "register" : "login"); }}
      />
    );
  } else if (step === "location") {
    content = <LocationPage onUseLocation={useLocation} onSkip={() => setStep("ready")} locating={locating} />;
  } else if (step === "ready") {
    content = <ReadyPage name={authedProfile?.name} onDone={() => finish(authedProfile)} />;
  } else if (step === "profile" && authedProfile) {
    content = <ProfilePage profile={authedProfile} onClose={onClose} onLogout={logout} showClose={variant === "modal"} />;
  } else {
    content = null;
  }

  return (
    <Sheet variant={variant} onClose={onClose}>
      {content}
    </Sheet>
  );
}
