import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { startPayment, sendOrderToWhatsApp, parsePriceToRupees } from "../lib/razorpay.js";

const BuyModalContext = createContext(null);

export function BuyModalProvider({ children }) {
  const [service, setService] = useState(null);

  const openBuyModal = useCallback((svc) => setService(svc), []);
  const closeBuyModal = useCallback(() => setService(null), []);

  return (
    <BuyModalContext.Provider value={{ openBuyModal }}>
      {children}
      {service && <BuyModal service={service} onClose={closeBuyModal} />}
    </BuyModalContext.Provider>
  );
}

export function useBuyModal() {
  const ctx = useContext(BuyModalContext);
  if (!ctx) throw new Error("useBuyModal must be used within a BuyModalProvider");
  return ctx;
}

function BuyModal({ service, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [paid, setPaid] = useState(false);
  const [waUrl, setWaUrl] = useState("");
  const nameRef = useRef(null);

  const nameValid = name.trim().length > 1;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const phoneValid = /^[6-9]\d{9}$/.test(phone.trim());
  const valid = nameValid && emailValid && phoneValid;

  useEffect(() => {
    nameRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape" && (paid || !busy)) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busy, paid]);

  const submit = async (e) => {
    e.preventDefault();
    if (!valid || busy) return;
    setBusy(true);
    setError("");
    const fullPhone = `+91${phone.trim()}`;
    await startPayment(
      {
        name: name.trim(),
        email: email.trim(),
        phone: fullPhone,
        service: service.name,
        amount: parsePriceToRupees(service.price),
      },
      {
        onSuccess: (response) => {
          const url = sendOrderToWhatsApp(
            {
              name: name.trim(),
              email: email.trim(),
              phone: fullPhone,
              service: service.name,
              price: service.price,
              paymentId: response.razorpay_payment_id,
            },
            response.waWindow
          );
          setWaUrl(url);
          setBusy(false);
          setPaid(true);
        },
        onError: (msg) => {
          setError(msg);
          setBusy(false);
        },
      }
    );
  };

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-navy-950/80 backdrop-blur-sm p-4"
      onClick={() => (paid || !busy) && onClose()}
      role="presentation"
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-white/15 bg-navy-900 p-6 md:p-7 shadow-2xl animate-[modalIn_.25s_ease-out]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="buy-modal-title"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 grid place-items-center w-8 h-8 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors"
        >
          <Icon name="close" className="w-4 h-4" />
        </button>

        {paid ? (
          <div className="text-center py-2">
            <span className="mx-auto grid place-items-center w-14 h-14 rounded-2xl bg-teal/15 text-teal-300">
              <Icon name="check" className="w-7 h-7" />
            </span>
            <h3 className="mt-4 font-display text-xl font-extrabold text-white">Payment successful!</h3>
            <p className="mt-2 text-sm text-white/60">
              Your payment for <span className="font-semibold text-teal-300">{service.name}</span> is done. Our team will contact you within 12 hours.
            </p>
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener"
                className="btn-press mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-teal-400 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-teal/30 hover:shadow-teal/50 transition-shadow"
              >
                <Icon name="whatsapp" className="w-4 h-4" /> Confirm on WhatsApp
              </a>
            )}
            <button
              onClick={onClose}
              className="btn-press mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 py-3 text-sm font-bold text-white/70 hover:bg-white/5 transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
        <>
        <span className="grid place-items-center w-11 h-11 rounded-2xl bg-teal/15 text-teal-300">
          <Icon name="shield" className="w-5 h-5" />
        </span>
        <h3 id="buy-modal-title" className="mt-3 font-display text-xl font-extrabold text-white">Confirm your details</h3>
        <p className="mt-1 text-sm text-white/55">You're one step away from getting started.</p>

        <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-navy-950/60 px-4 py-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/40">{service.name}</p>
            {service.title && <p className="mt-0.5 text-xs text-white/50 max-w-[13rem]">{service.title}</p>}
          </div>
          <span className="font-display text-lg font-extrabold text-white shrink-0">{service.price}</span>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="buy-name" className="block text-xs font-bold uppercase tracking-wider text-white/50">Full Name</label>
            <input
              id="buy-name"
              ref={nameRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              required
              disabled={busy}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-navy-950/50 px-3 py-3 text-sm text-white outline-none focus:border-teal-400 transition-colors placeholder:text-white/30 disabled:opacity-50"
            />
          </div>
          <div>
            <label htmlFor="buy-email" className="block text-xs font-bold uppercase tracking-wider text-white/50">Email</label>
            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-white/15 bg-navy-950/50 pl-3 pr-3 focus-within:border-teal-400 transition-colors">
              <Icon name="mail" className="w-4 h-4 text-teal-400 shrink-0" />
              <input
                id="buy-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                disabled={busy}
                placeholder="you@example.com"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/30 disabled:opacity-50"
              />
            </div>
          </div>
          <div>
            <label htmlFor="buy-phone" className="block text-xs font-bold uppercase tracking-wider text-white/50">Phone Number</label>
            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-white/15 bg-navy-950/50 pl-3 pr-3 focus-within:border-teal-400 transition-colors">
              <Icon name="phone" className="w-4 h-4 text-teal-400 shrink-0" />
              <span className="text-sm text-white/50">+91</span>
              <input
                id="buy-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                type="tel"
                inputMode="numeric"
                required
                disabled={busy}
                placeholder="10-digit mobile number"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/30 disabled:opacity-50"
              />
            </div>
          </div>

          {error && (
            <p className="flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-2.5 text-xs text-rose-300">
              <Icon name="close" className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!valid || busy}
            className="btn-press w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-teal-400 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-teal/30 hover:shadow-teal/50 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
          >
            {busy ? "Opening payment…" : "Proceed to Payment"}
            {!busy && <Icon name="arrow" className="w-4 h-4" />}
          </button>
          <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-white/40">
            <Icon name="shield" className="w-3.5 h-3.5" /> Secure payment via Razorpay
          </p>
        </form>
        </>
        )}
      </div>
    </div>
  );
}
