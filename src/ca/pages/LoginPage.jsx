import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../lib/auth.js";
import { BRAND } from "../config.js";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showPw, setShowPw] = useState(false);

  const valid = email.includes("@") && password.length >= 4;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!valid || busy) return;
    setBusy(true);
    setError("");
    try {
      await login(email.trim(), password);
      navigate("/ca-firm/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient background blobs */}
      <div
        className="mesh-blob w-[500px] h-[500px] bg-teal-500/10 -top-40 -left-40"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="mesh-blob w-[400px] h-[400px] bg-blue-500/10 bottom-0 -right-32"
        style={{ animationDelay: "7s" }}
      />

      <div className="relative w-full max-w-sm">
        {/* Logo / brand — click to go to dashboard */}
        <div className="text-center mb-8">
          <button
            type="button"
            onClick={() => navigate("/ca-firm/admin/dashboard")}
            className="group inline-flex flex-col items-center gap-0 focus:outline-none cursor-pointer"
            title="Go to Dashboard"
          >
            <div className="mb-3 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 shadow-lg shadow-teal/30 group-hover:scale-105 group-hover:shadow-teal/50 transition-all duration-200">
              <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-white" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <h1 className="font-display text-2xl font-extrabold text-white group-hover:text-teal-300 transition-colors duration-200">{BRAND}</h1>
            <p className="mt-1 text-sm text-white/50 group-hover:text-white/70 transition-colors duration-200">Admin Portal — Sign in to continue</p>
          </button>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-7 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Email */}
            <div>
              <label htmlFor="login-email" className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-1.5">
                Email Address
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-navy-950/60 pl-3.5 pr-3 focus-within:border-teal-400 transition-colors">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 7 10-7" />
                </svg>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="[EMAIL_ADDRESS]"
                  required
                  disabled={busy}
                  autoComplete="email"
                  className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/30 disabled:opacity-50"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="login-password" className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-1.5">
                Password
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-navy-950/60 pl-3.5 pr-2 focus-within:border-teal-400 transition-colors">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                  id="login-password"
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  disabled={busy}
                  autoComplete="current-password"
                  className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/30 disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                  className="p-2 text-white/40 hover:text-white transition-colors"
                >
                  {showPw ? (
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-2.5 text-xs text-rose-300">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              id="login-submit"
              type="submit"
              disabled={!valid || busy}
              className="btn-press w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-teal-400 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-teal/30 hover:shadow-teal/50 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none mt-2"
            >
              {busy ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  Signing in…
                </>
              ) : (
                <>
                  Sign In
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-white/30">
          © {new Date().getFullYear()} {BRAND}. Admin access only.
        </p>
      </div>
    </div>
  );
}
