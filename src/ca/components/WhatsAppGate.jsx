import React, { createContext, useContext, useState } from "react";
import Icon from "./Icon.jsx";

const GateContext = createContext(null);

export function WhatsAppGateProvider({ children }) {
  const [open, setOpen] = useState(false);

  const promptPurchase = () => setOpen(true);
  const close = () => setOpen(false);
  const viewPlans = () => {
    close();
    document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <GateContext.Provider value={{ promptPurchase }}>
      {children}
      {open && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-navy-950/80 backdrop-blur-sm p-4"
          onClick={close}
          role="presentation"
        >
          <div
            className="relative w-full max-w-sm rounded-3xl border border-white/15 bg-navy-900 p-6 md:p-7 shadow-2xl animate-[modalIn_.25s_ease-out] text-center"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wa-gate-title"
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 grid place-items-center w-8 h-8 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Icon name="close" className="w-4 h-4" />
            </button>

            <span className="mx-auto grid place-items-center w-12 h-12 rounded-2xl bg-teal/15 text-teal-300">
              <Icon name="whatsapp" className="w-6 h-6" />
            </span>
            <h3 id="wa-gate-title" className="mt-4 font-display text-lg font-extrabold text-white">
              Purchase a plan to connect
            </h3>
            <p className="mt-2 text-sm text-white/60">
              To chat with our team on WhatsApp, please purchase a plan first — our experts will reach out right after your order.
            </p>

            <button
              onClick={viewPlans}
              className="btn-press mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-teal-400 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-teal/30 hover:shadow-teal/50 transition-shadow"
            >
              View Plans <Icon name="arrow" className="w-4 h-4" />
            </button>
            <button onClick={close} className="mt-3 text-xs font-semibold text-white/50 hover:text-white transition-colors">
              Maybe later
            </button>
          </div>
        </div>
      )}
    </GateContext.Provider>
  );
}

export function useWhatsAppGate() {
  const ctx = useContext(GateContext);
  if (!ctx) throw new Error("useWhatsAppGate must be used within a WhatsAppGateProvider");
  return ctx;
}
