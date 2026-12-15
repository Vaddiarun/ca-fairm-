import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { SERVICES_TABS } from "../servicesData.js";
import Nav from "../components/Nav.jsx";
import { Footer, FloatWA } from "../components/Contact.jsx";
import { Reveal, CTA } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import { wa } from "../config.js";
import { useWhatsAppGate } from "../components/WhatsAppGate.jsx";

const THEMES = {
  "income-tax": {
    glow: "from-amber-600/20 to-yellow-500/10 border-yellow-500/20 hover:border-yellow-500/40",
    text: "text-yellow-400",
    accent: "yellow",
    badge: "border-yellow-400/30 bg-yellow-400/10 text-yellow-300",
    iconBg: "from-yellow-500 to-amber-500",
    btnVariant: "gold",
    glowColor: "bg-yellow-500/10",
    line: "border-yellow-500",
    chip: "text-yellow-300"
  },
  "gst": {
    glow: "from-emerald-600/20 to-teal-500/10 border-emerald-500/20 hover:border-emerald-500/40",
    text: "text-emerald-400",
    accent: "teal",
    badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    iconBg: "from-emerald-500 to-teal-500",
    btnVariant: "teal",
    glowColor: "bg-teal-500/10",
    line: "border-teal-400",
    chip: "text-teal-300"
  },
  "roc": {
    glow: "from-brand-600/20 to-blue-500/10 border-brand-500/20 hover:border-brand-500/40",
    text: "text-brand-400",
    accent: "brand",
    badge: "border-brand-500/30 bg-brand-500/10 text-brand-400",
    iconBg: "from-brand-500 to-blue-600",
    btnVariant: "primary",
    glowColor: "bg-brand-500/10",
    line: "border-brand-500",
    chip: "text-brand-400"
  },
  "accounting": {
    glow: "from-purple-600/20 to-indigo-500/10 border-purple-500/20 hover:border-purple-500/40",
    text: "text-purple-400",
    accent: "teal",
    badge: "border-purple-400/30 bg-purple-400/10 text-purple-300",
    iconBg: "from-purple-500 to-indigo-500",
    btnVariant: "teal",
    glowColor: "bg-purple-500/10",
    line: "border-teal-400",
    chip: "text-teal-300"
  },
  "hr": {
    glow: "from-rose-600/20 to-pink-500/10 border-rose-500/20 hover:border-rose-500/40",
    text: "text-rose-400",
    accent: "brand",
    badge: "border-rose-400/30 bg-rose-400/10 text-rose-300",
    iconBg: "from-rose-500 to-pink-500",
    btnVariant: "primary",
    glowColor: "bg-rose-500/10",
    line: "border-brand-500",
    chip: "text-rose-300"
  },
  "insurance": {
    glow: "from-cyan-600/20 to-teal-500/10 border-cyan-500/20 hover:border-cyan-500/40",
    text: "text-cyan-400",
    accent: "teal",
    badge: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
    iconBg: "from-cyan-500 to-teal-500",
    btnVariant: "teal",
    glowColor: "bg-teal-500/10",
    line: "border-teal-400",
    chip: "text-teal-300"
  },
  "loans": {
    glow: "from-gold-600/20 to-amber-500/10 border-gold-500/20 hover:border-gold-500/40",
    text: "text-gold-300",
    accent: "gold",
    badge: "border-gold-400/30 bg-gold-400/10 text-gold-300",
    iconBg: "from-gold-500 to-amber-500",
    btnVariant: "gold",
    glowColor: "bg-gold-400/10",
    line: "border-gold-400",
    chip: "text-gold-300"
  },
};

export default function ServiceDetailPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { promptPurchase } = useWhatsAppGate();

  const service = SERVICES_TABS.find((s) => s.id === serviceId);
  const theme = THEMES[serviceId] || THEMES["income-tax"];

  // Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subService, setSubService] = useState("");
  const [message, setMessage] = useState("");

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  if (!service) {
    return (
      <div className="min-h-screen bg-navy-950 text-white flex flex-col items-center justify-center p-5 text-center">
        <h1 className="text-4xl font-extrabold mb-4 text-rose-400">Service Not Found</h1>
        <p className="text-white/60 mb-8 max-w-md">The service page you are looking for does not exist or may have been moved.</p>
        <Link to="/ca-firm" className="btn-press inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-700/30 hover:bg-brand-700">
          Return to Home
        </Link>
      </div>
    );
  }

  // Pre-fill dropdown if user clicks a card
  const handleSelectService = (title) => {
    setSubService(title);
    const formEl = document.getElementById("inquiry-form-section");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    // Format WhatsApp message
    const inquiryText = `Hi JSKA,\n\nI want to inquire about *${service.label}* - *${subService || "General inquiry"}*.\n\n*My Details:*\n- *Name:* ${name.trim()}\n- *Phone:* ${phone.trim()}\n- *Message:* ${message.trim() || "N/A"}\n\nThank you!`;
    
    // Redirect
    window.open(wa(inquiryText), "_blank");
  };

  return (
    <div className="relative min-h-screen bg-navy-950 text-white overflow-x-hidden">
      <Nav />

      {/* Main Content */}
      <main className="pt-28 pb-16">
        
        {/* Dynamic Background Glow */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className={`absolute top-0 left-1/4 w-[40rem] h-[40rem] ${theme.glowColor} blur-[120px] rounded-full opacity-60`} />
        </div>

        <div className="max-w-7xl mx-auto px-5">
          
          {/* Breadcrumb / Back button */}
          <div className="mb-8">
            <Link to="/ca-firm" className="inline-flex items-center gap-2 text-sm font-bold text-teal-400/80 hover:text-teal-300 transition-colors group">
              <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to All Offerings
            </Link>
          </div>

          {/* Hero Header */}
          <Reveal>
            <div className={`relative overflow-hidden rounded-3xl border bg-navy-900/50 p-8 md:p-14 ${theme.glow} shadow-xl mb-12`}>
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${theme.badge} mb-6`}>
                <Icon name="sparkle" className="w-3.5 h-3.5" /> JSKA Services
              </span>
              <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl mb-4">
                {service.hero.title}
              </h1>
              <p className="text-lg md:text-xl text-white/85 font-medium max-w-2xl mb-4 leading-relaxed">
                {service.hero.subtitle}
              </p>
              <p className="text-white/60 text-sm md:text-base max-w-3xl mb-8 leading-relaxed">
                {service.hero.desc}
              </p>
              <div className="flex flex-wrap gap-4">
                <CTA onClick={() => handleSelectService("General Inquiry")} variant={theme.btnVariant}>{service.hero.primaryCta}</CTA>
                <CTA onClick={promptPurchase} variant="ghost" icon="whatsapp">{service.hero.secondaryCta}</CTA>
              </div>
            </div>
          </Reveal>

          {/* Sub-Services Grid */}
          <div className="mb-16">
            <h2 className={`text-2xl font-extrabold text-white mb-8 border-l-4 ${theme.line} pl-4`}>
              Our Specialized Offerings
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.services.map((svc, i) => (
                <Reveal key={i} delay={i * 50}>
                  <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 h-full flex flex-col justify-between hover:bg-white/[0.04] hover:border-white/20 transition-all shadow-md group">
                    <div>
                      <h3 className={`font-bold text-lg mb-3 ${theme.chip}`}>{svc.title}</h3>
                      <p className="text-sm text-white/65 leading-relaxed mb-6">{svc.desc}</p>
                    </div>
                    <button
                      onClick={() => handleSelectService(svc.title)}
                      className="text-left text-xs font-bold text-teal-400 group-hover:text-teal-300 transition-colors flex items-center gap-1 mt-auto"
                    >
                      Inquire now <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Extras / Features Section */}
          {service.extras && service.extras.length > 0 && (
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {service.extras.map((extra, i) => (
                <Reveal key={i} delay={i * 100}>
                  <div className="bg-navy-900/40 border border-white/10 rounded-3xl p-8 h-full shadow-lg">
                    <h3 className="font-display text-2xl font-bold text-white mb-2">{extra.title}</h3>
                    {extra.subtitle && <p className="text-white/80 font-medium mb-4 text-sm">{extra.subtitle}</p>}
                    {extra.desc && <p className="text-sm text-white/60 mb-5 leading-relaxed">{extra.desc}</p>}
                    
                    {extra.list && (
                      <ul className="space-y-3 mb-6">
                        {extra.list.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-white/70">
                            <Icon name="check" className={`w-4 h-4 shrink-0 mt-0.5 ${theme.text}`} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {extra.items && extra.type === "list" && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {extra.items.map((item, idx) => (
                          <span key={idx} className="bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5 text-xs text-white/70">
                            {item}
                          </span>
                        ))}
                      </div>
                    )}

                    {extra.items && extra.type === "features" && (
                      <ul className="space-y-4 mt-4">
                        {extra.items.map((item, idx) => (
                          <li key={idx} className="bg-white/5 rounded-xl p-4 border border-white/5">
                            <strong className={`block text-sm mb-1 ${theme.chip}`}>{item.title}</strong>
                            <span className="text-xs text-white/60">{item.desc}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {extra.cta && (
                      <div className="mt-6">
                        <CTA onClick={() => handleSelectService(extra.title)} variant="ghost" className="text-xs py-2">{extra.cta}</CTA>
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {/* Interactive Form Section */}
          <div id="inquiry-form-section" className="relative scroll-mt-28">
            <Reveal>
              <div className="grid lg:grid-cols-2 gap-10 bg-navy-900/60 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-80 h-80 ${theme.glowColor} blur-[90px] rounded-full opacity-30 pointer-events-none`} />
                <div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${theme.badge} mb-4`}>
                    Inquiry Desk
                  </span>
                  <h2 className="font-display text-3xl font-extrabold text-white mb-4">Request a Consultation</h2>
                  <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6">
                    Fill out the inquiry form and instantly connect with our advisory team on WhatsApp with your query details. We will guide you with appropriate options.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm text-white/70">
                      <span className="grid place-items-center w-8 h-8 rounded-lg bg-teal-500/10 text-teal-300">
                        <Icon name="check" className="w-4 h-4" />
                      </span>
                      <span>Instant redirection to official chat support</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-white/70">
                      <span className="grid place-items-center w-8 h-8 rounded-lg bg-teal-500/10 text-teal-300">
                        <Icon name="check" className="w-4 h-4" />
                      </span>
                      <span>Detailed, formatted request pre-filled</span>
                    </div>
                  </div>
                </div>
                
                {/* Form Elements */}
                <form onSubmit={handleInquirySubmit} className="space-y-4 relative z-10">
                  <div>
                    <label className="block text-xs font-bold uppercase text-white/50 tracking-wider mb-2">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 focus:bg-white/10 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-white/50 tracking-wider mb-2">Phone Number</label>
                    <input
                      type="tel"
                      required
                      pattern="[6789][0-9]{9}"
                      placeholder="10-digit mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 focus:bg-white/10 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-white/50 tracking-wider mb-2">Specific Service Interest</label>
                    <select
                      value={subService}
                      onChange={(e) => setSubService(e.target.value)}
                      className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 focus:bg-white/10 transition-colors"
                    >
                      <option value="">General Service Inquiry</option>
                      {service.services.map((svc) => (
                        <option key={svc.title} value={svc.title}>{svc.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-white/50 tracking-wider mb-2">Message (Optional)</label>
                    <textarea
                      rows={3}
                      placeholder="Describe your tax or business compliance query..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 focus:bg-white/10 transition-colors resize-none"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full btn-press inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-teal-400 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-teal/30 hover:shadow-teal/50 transition-shadow mt-2"
                  >
                    Send to WhatsApp <Icon name="whatsapp" className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </Reveal>
          </div>

        </div>
      </main>

      <Footer />
      <FloatWA />
    </div>
  );
}
