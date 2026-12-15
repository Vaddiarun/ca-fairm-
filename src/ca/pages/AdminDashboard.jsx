import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { logout, generatePaymentLink, fetchLinks } from "../lib/auth.js";
import { BRAND } from "../config.js";
import { ITR_PLANS, WIDE_CARDS, ADVISORY } from "../data.js";
import { parsePriceToRupees } from "../lib/razorpay.js";

// ── All available plans ────────────────────────────────────────────────────
const ALL_PLANS = [
  ...ITR_PLANS.map((p) => ({ label: `${p.name} — ${p.price}`, name: p.name, price: p.price, amount: parsePriceToRupees(p.price) })),
  ...WIDE_CARDS.map((p) => ({ label: `${p.name} — ${p.price}`, name: p.name, price: p.price, amount: parsePriceToRupees(p.price) })),
  ...ADVISORY.map((p) => ({ label: `${p.name} — ${p.price}`, name: p.name, price: p.price, amount: parsePriceToRupees(p.price) })),
];

const STATUS_STYLE = {
  PAID:    "bg-teal-400/15 text-teal-300 border-teal-400/30",
  PENDING: "bg-amber-400/15 text-amber-300 border-amber-400/30",
  EXPIRED: "bg-white/10 text-white/40 border-white/10",
};

export default function AdminDashboard() {
  const navigate = useNavigate();

  // ── Form state ─────────────────────────────────────────────────────────
  const [phone, setPhone] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(ALL_PLANS[0]);
  const [customMode, setCustomMode] = useState(false);   // true = custom amount
  const [customAmount, setCustomAmount] = useState("");  // raw rupee string
  const [customPlanLabel, setCustomPlanLabel] = useState(""); // description
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const [lastLink, setLastLink] = useState(null);

  // ── Link history ───────────────────────────────────────────────────────
  const [links, setLinks] = useState([]);
  const [loadingLinks, setLoadingLinks] = useState(true);
  const [linksError, setLinksError] = useState("");

  const phoneValid = /^[6-9]\d{9}$/.test(phone.trim());
  const nameValid  = customerName.trim().length > 1;
  const amountValid = customMode
    ? Number(customAmount) >= 1
    : true; // plan always has amount
  const planLabelValid = customMode
    ? customPlanLabel.trim().length > 0
    : true;
  const formValid = phoneValid && nameValid && amountValid && planLabelValid;

  // ── Load history on mount ──────────────────────────────────────────────
  const loadLinks = useCallback(async () => {
    setLoadingLinks(true);
    setLinksError("");
    try {
      const data = await fetchLinks();
      setLinks(data);
    } catch (err) {
      setLinksError(err.message);
    } finally {
      setLoadingLinks(false);
    }
  }, []);

  useEffect(() => {
    loadLinks();
  }, [loadLinks]);

  // ── Generate link ──────────────────────────────────────────────────────
  async function handleGenerate(e) {
    e.preventDefault();
    if (!formValid || busy) return;
    setBusy(true);
    setFormError("");
    setLastLink(null);
    try {
      const finalAmount   = customMode ? Number(customAmount) : selectedPlan.amount;
      const finalPlanName = customMode ? customPlanLabel.trim() : selectedPlan.name;
      const result = await generatePaymentLink({
        phone: phone.trim(),
        amount: finalAmount,
        planName: finalPlanName,
        customerName: customerName.trim(),
      });
      setLastLink(result);
      setPhone("");
      setCustomerName("");
      setCustomAmount("");
      setCustomPlanLabel("");
      await loadLinks();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function handleLogout() {
    logout();
    navigate("/ca-firm/admin/login", { replace: true });
  }

  function copyLink(url) {
    navigator.clipboard.writeText(url).catch(() => {});
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      {/* ── Top Nav ─────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 border-b border-white/8 bg-navy-950/90 backdrop-blur-md px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold text-white/90 leading-none">{BRAND}</p>
            <p className="text-[10px] text-white/40">Admin Dashboard</p>
          </div>
        </div>
        <button
          id="admin-logout"
          onClick={handleLogout}
          className="btn-press flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold text-white/70 hover:text-white hover:bg-white/10 transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 space-y-8">

        {/* ── Page heading ────────────────────────────────────────────── */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold text-white">
            💳 Payment Link Generator
          </h1>
          <p className="mt-1 text-sm text-white/50">
            Enter a customer's phone number and plan — they'll receive a Razorpay payment link instantly.
          </p>
        </div>

        {/* ── Generate form ────────────────────────────────────────────── */}
        <div className="rounded-3xl border border-white/10 bg-white/4 backdrop-blur-sm p-6 md:p-8">
          <h2 className="font-display text-base font-bold text-white mb-6">Generate New Payment Link</h2>

          <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Phone */}
            <div className="md:col-span-2 md:max-w-sm">
              <label htmlFor="gen-phone" className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-1.5">
                Customer Phone Number *
              </label>
              <div className={`flex items-center gap-2 rounded-xl border bg-navy-950/60 pl-3.5 pr-3 transition-colors ${phoneValid || !phone ? "border-white/15 focus-within:border-teal-400" : "border-rose-400/50"}`}>
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.64a16 16 0 0 0 6 6l1.27-.84a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span className="text-sm text-white/50 select-none">+91</span>
                <input
                  id="gen-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="10-digit mobile number"
                  required
                  disabled={busy}
                  className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/30 disabled:opacity-50"
                />
              </div>
              {phone && !phoneValid && (
                <p className="mt-1 text-xs text-rose-400">Enter a valid 10-digit Indian mobile number</p>
              )}
            </div>

            {/* Customer name — REQUIRED by backend */}
            <div>
              <label htmlFor="gen-name" className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-1.5">
                Customer Name *
              </label>
              <div className={`flex items-center gap-2 rounded-xl border bg-navy-950/60 pl-3.5 pr-3 transition-colors ${nameValid || !customerName ? "border-white/15 focus-within:border-teal-400" : "border-rose-400/50"}`}>
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                </svg>
                <input
                  id="gen-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  required
                  disabled={busy}
                  className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/30 disabled:opacity-50"
                />
              </div>
              {customerName && !nameValid && (
                <p className="mt-1 text-xs text-rose-400">Please enter customer's full name</p>
              )}
            </div>

            {/* ── Mode toggle: Plan vs Custom ── */}
            <div className="md:col-span-2">
              <p className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-2">Amount Mode</p>
              <div className="inline-flex rounded-xl border border-white/12 bg-navy-950/60 p-1 gap-1">
                <button
                  type="button"
                  onClick={() => setCustomMode(false)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                    !customMode
                      ? "bg-teal-500 text-navy-950 shadow"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  Select Plan
                </button>
                <button
                  type="button"
                  onClick={() => setCustomMode(true)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                    customMode
                      ? "bg-teal-500 text-navy-950 shadow"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  ✏️ Custom Amount
                </button>
              </div>
            </div>

            {!customMode ? (
              /* ── Plan picker ── */
              <div>
                <label htmlFor="gen-plan" className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-1.5">
                  Select Plan *
                </label>
                <div className="relative">
                  <select
                    id="gen-plan"
                    value={selectedPlan.name}
                    onChange={(e) => setSelectedPlan(ALL_PLANS.find((p) => p.name === e.target.value))}
                    disabled={busy}
                    className="w-full appearance-none rounded-xl border border-white/15 bg-navy-950/80 px-4 py-3 pr-10 text-sm text-white outline-none focus:border-teal-400 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {ALL_PLANS.map((p) => (
                      <option key={p.name} value={p.name} className="bg-[#04101F]">
                        {p.label}
                      </option>
                    ))}
                  </select>
                  <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
                {/* Show selected plan's amount as read-only pill */}
                <p className="mt-1.5 text-xs text-white/40">
                  Amount: <span className="font-bold text-teal-300">₹{selectedPlan.amount.toLocaleString("en-IN")}</span>
                </p>
              </div>
            ) : (
              /* ── Custom amount + label ── */
              <>
                <div>
                  <label htmlFor="gen-custom-amount" className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-1.5">
                    Custom Amount (₹) *
                  </label>
                  <div className={`flex items-center gap-2 rounded-xl border bg-navy-950/60 pl-3.5 pr-3 transition-colors ${
                    amountValid || !customAmount ? "border-white/15 focus-within:border-teal-400" : "border-rose-400/50"
                  }`}>
                    <span className="text-sm font-bold text-teal-400 shrink-0">₹</span>
                    <input
                      id="gen-custom-amount"
                      type="number"
                      inputMode="numeric"
                      min="1"
                      step="1"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value.replace(/[^0-9]/g, ""))}
                      placeholder="e.g. 1499"
                      required
                      disabled={busy}
                      className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/30 disabled:opacity-50 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                  </div>
                  {customAmount && !amountValid && (
                    <p className="mt-1 text-xs text-rose-400">Amount must be at least ₹1</p>
                  )}
                </div>

                <div>
                  <label htmlFor="gen-plan-label" className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-1.5">
                    Service / Plan Label *
                  </label>
                  <div className={`flex items-center gap-2 rounded-xl border bg-navy-950/60 pl-3.5 pr-3 transition-colors ${
                    planLabelValid || !customPlanLabel ? "border-white/15 focus-within:border-teal-400" : "border-rose-400/50"
                  }`}>
                    <svg viewBox="0 0 24 24" className="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" />
                    </svg>
                    <input
                      id="gen-plan-label"
                      type="text"
                      value={customPlanLabel}
                      onChange={(e) => setCustomPlanLabel(e.target.value)}
                      placeholder="e.g. ITR Filing — Special Offer"
                      required
                      disabled={busy}
                      className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/30 disabled:opacity-50"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Error */}
            {formError && (
              <div className="md:col-span-2 flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-2.5 text-xs text-rose-300">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {formError}
              </div>
            )}

            {/* Success */}
            {lastLink && (
              <div className="md:col-span-2 rounded-2xl border border-teal-400/30 bg-teal-400/10 px-4 py-4">
                <p className="text-xs font-bold text-teal-300 uppercase tracking-wider mb-2">✅ Payment Link Generated &amp; Sent!</p>
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-navy-950/60 px-3 py-2.5">
                  <span className="flex-1 text-sm text-white font-mono truncate">{lastLink.shortUrl}</span>
                  <button
                    type="button"
                    onClick={() => copyLink(lastLink.shortUrl)}
                    className="shrink-0 text-teal-400 hover:text-teal-300 transition-colors p-1"
                    title="Copy link"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  </button>
                  <a
                    href={lastLink.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-teal-400 hover:text-teal-300 transition-colors p-1"
                    title="Open link"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                </div>
              </div>
            )}

            {/* Submit */}
            <div className="md:col-span-2">
              <button
                id="gen-submit"
                type="submit"
                disabled={!formValid || busy}
                className="btn-press inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-teal-400 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-teal/30 hover:shadow-teal/50 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
              >
                {busy ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Generating…
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                    Generate &amp; Send Payment Link
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* ── Links history table ──────────────────────────────────────── */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-base font-bold text-white">Payment Link History</h2>
            <button
              onClick={loadLinks}
              disabled={loadingLinks}
              className="btn-press flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors disabled:opacity-40"
            >
              <svg viewBox="0 0 24 24" className={`w-3.5 h-3.5 ${loadingLinks ? "animate-spin" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M23 4v6h-6" /><path d="M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
              </svg>
              Refresh
            </button>
          </div>

          {linksError && (
            <div className="rounded-2xl border border-rose-400/20 bg-rose-400/8 px-4 py-3 text-sm text-rose-300 mb-4">
              {linksError}
            </div>
          )}

          {loadingLinks ? (
            <div className="rounded-3xl border border-white/8 bg-white/3 p-12 text-center">
              <svg className="w-6 h-6 animate-spin text-teal-400 mx-auto mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              <p className="text-sm text-white/40">Loading links…</p>
            </div>
          ) : links.length === 0 ? (
            <div className="rounded-3xl border border-white/8 bg-white/3 p-12 text-center">
              <p className="text-2xl mb-2">🔗</p>
              <p className="text-sm text-white/50">No payment links yet. Generate your first one above!</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-white/8 bg-white/3">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/8">
                    <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-white/40">Customer</th>
                    <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-white/40">Phone</th>
                    <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-white/40">Plan</th>
                    <th className="px-5 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-white/40">Amount</th>
                    <th className="px-5 py-4 text-center text-[11px] font-bold uppercase tracking-wider text-white/40">Status</th>
                    <th className="px-5 py-4 text-center text-[11px] font-bold uppercase tracking-wider text-white/40">Link</th>
                  </tr>
                </thead>
                <tbody>
                  {links.map((link, i) => (
                    <tr key={link.linkId || i} className="border-b border-white/5 last:border-none hover:bg-white/3 transition-colors">
                      <td className="px-5 py-4 font-medium text-white">
                        {link.customerName || <span className="text-white/30">—</span>}
                      </td>
                      <td className="px-5 py-4 text-white/70 font-mono text-xs">{link.phone}</td>
                      <td className="px-5 py-4 text-white/80">{link.planName}</td>
                      <td className="px-5 py-4 text-right font-display font-bold text-white">
                        ₹{(link.amount || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${STATUS_STYLE[link.status] || STATUS_STYLE.PENDING}`}>
                          {link.status === "PAID" ? "✓ " : ""}
                          {link.status || "Pending"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        {link.shortUrl ? (
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => copyLink(link.shortUrl)}
                              className="text-white/40 hover:text-teal-400 transition-colors"
                              title="Copy link"
                            >
                              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                              </svg>
                            </button>
                            <a
                              href={link.shortUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-white/40 hover:text-teal-400 transition-colors"
                              title="Open link"
                            >
                              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                              </svg>
                            </a>
                          </div>
                        ) : (
                          <span className="text-white/20 text-xs">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
