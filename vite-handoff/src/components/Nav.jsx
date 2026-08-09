import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import { Logo, CTA } from "./ui.jsx";
import { useWhatsAppGate } from "./WhatsAppGate.jsx";
import { getToken } from "../lib/auth.js";

export default function Nav() {
  const { promptPurchase } = useWhatsAppGate();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isLoggedIn = !!getToken();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const serviceLinks = [
    { label: "Home", path: "/" },
    { label: "Income Tax", path: "/services/income-tax" },
    { label: "GST", path: "/services/gst" },
    { label: "ROC & MCA", path: "/services/roc" },
    { label: "Accounting", path: "/services/accounting" },
    { label: "HR & Payroll", path: "/services/hr" },
    { label: "Insurance", path: "/services/insurance" },
    { label: "Loans", path: "/services/loans" }
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-navy-950/85 backdrop-blur-xl border-b border-white/10 py-3" : "py-5"}`}>
      <nav className="max-w-7xl mx-auto px-5 flex items-center justify-between">
        <Logo />

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-1.5">
          {serviceLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="relative px-3.5 py-2 text-sm font-semibold text-white/70 hover:text-white transition-colors group"
            >
              {link.label}
              <span className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 bg-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
          ))}
        </div>

        {/* Desktop right side */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Admin Dashboard button */}
          <button
            id="nav-admin-dashboard"
            onClick={() => navigate("/admin/dashboard")}
            title="Admin Dashboard"
            className={`btn-press flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wide transition-all duration-200 border ${
              isLoggedIn
                ? "bg-teal-400/15 border-teal-400/40 text-teal-300 hover:bg-teal-400/25 hover:border-teal-400/70"
                : "bg-white/5 border-white/12 text-white/50 hover:bg-white/10 hover:text-white/80"
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            Dashboard
          </button>

          <CTA onClick={promptPurchase} variant="teal" icon="whatsapp" className="py-2.5">Chat on WhatsApp</CTA>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="lg:hidden grid place-items-center w-10 h-10 rounded-lg border border-white/15 text-white">
          <Icon name={open ? "close" : "menu"} className="w-5 h-5" />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-[35rem]" : "max-h-0"}`}>
        <div className="px-5 pt-3 pb-5 flex flex-col gap-1 bg-navy-950/95 backdrop-blur-xl border-t border-white/10">
          {serviceLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className="px-3 py-3 rounded-lg text-sm font-semibold text-white/80 hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}

          {/* Admin Dashboard — mobile */}
          <button
            id="nav-admin-dashboard-mobile"
            onClick={() => { setOpen(false); navigate("/admin/dashboard"); }}
            className={`flex items-center gap-2 px-3 py-3 rounded-lg text-sm font-bold transition-colors ${
              isLoggedIn
                ? "text-teal-300 bg-teal-400/10 hover:bg-teal-400/20"
                : "text-white/50 hover:bg-white/5 hover:text-white"
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            Admin Dashboard
          </button>

          <CTA onClick={() => { setOpen(false); promptPurchase(); }} variant="teal" icon="whatsapp" className="mt-2 w-full">Chat on WhatsApp</CTA>
        </div>
      </div>
    </header>
  );
}
