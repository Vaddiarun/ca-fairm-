import React from "react";
import { useNavigate } from "react-router-dom";
import { Reveal, CTA, SectionHead } from "./ui.jsx";
import Icon from "./Icon.jsx";
import { useWhatsAppGate } from "./WhatsAppGate.jsx";
import { 
  HOMEPAGE_NEW_SERVICES, 
  HOMEPAGE_CUSTOMER_NEEDS, 
  HOMEPAGE_WHO_WE_SERVE, 
  HOMEPAGE_WHY_JSKA, 
  HOMEPAGE_HOW_IT_WORKS 
} from "../servicesData.js";

export function NewServicesSection() {
  const navigate = useNavigate();
  const handleCardClick = (id) => {
    if (id) {
      navigate(`/ca-firm/services/${id}`);
    }
  };
  
  return (
    <section className="py-24 border-y border-white/10 bg-navy-950/80">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHead kicker="Our Offerings" title="How Can We Help You?" sub="Choose the service you need to keep your business running smoothly." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HOMEPAGE_NEW_SERVICES.map((s, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:bg-white/[0.05] hover:border-teal-400/50 transition-all h-full flex flex-col cursor-pointer" onClick={() => handleCardClick(s.id)}>
                <h3 className="font-bold text-lg text-white mb-2">{s.title}</h3>
                <p className="text-sm text-white/60 mb-6 grow">{s.desc}</p>
                <div className="text-teal-400 font-semibold text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  {s.link}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CustomerNeedSection() {
  const { promptPurchase } = useWhatsAppGate();
  
  return (
    <section className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHead kicker="Solutions" title="What Do You Need Help With?" sub="Tell us your requirements and we will match you with the right expertise." />
        <div className="grid md:grid-cols-2 gap-4">
          {HOMEPAGE_CUSTOMER_NEEDS.map((s, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-colors">
                <div>
                  <h4 className="font-bold text-white mb-1">{s.title}</h4>
                  <p className="text-xs text-white/60">{s.desc}</p>
                </div>
                <CTA onClick={promptPurchase} variant="ghost" className="shrink-0 text-xs py-2 px-4">{s.btn}</CTA>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhoWeServeSection() {
  return (
    <section className="py-24 bg-navy-950 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 relative">
        <SectionHead kicker="Our Clients" title="Supporting Different Types of Customers" sub="We provide tailored solutions depending on your business size and structure." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOMEPAGE_WHO_WE_SERVE.map((s, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-6 h-full">
                <Icon name="star" className="w-6 h-6 text-brand-400 mb-4" />
                <h4 className="font-display font-bold text-lg text-white mb-2">{s.title}</h4>
                <p className="text-sm text-white/60">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyJskaSection() {
  return (
    <section className="py-24 bg-navy-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHead kicker="Why Us" title="One Partner. Multiple Business Solutions." sub="Experience seamless compliance and advisory under one roof." />
        <div className="grid md:grid-cols-2 gap-6">
          {HOMEPAGE_WHY_JSKA.map((s, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="flex gap-4">
                <div className="shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center">
                    <Icon name="check" className="w-5 h-5 text-teal-400" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">{s.title}</h4>
                  <p className="text-sm text-white/60 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="py-24 bg-navy-950">
      <div className="max-w-7xl mx-auto px-5 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-gold-300 mb-6">
            <Icon name="sparkle" className="w-3.5 h-3.5" /> Getting Started
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-16">
            Simple. Transparent. <br className="hidden sm:block" /> Requirement-Focused.
          </h2>
        </Reveal>
        <div className="flex flex-col md:flex-row justify-center gap-4 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-white/10" />
          
          {HOMEPAGE_HOW_IT_WORKS.map((s, i) => (
            <Reveal key={i} delay={i * 100} className="relative z-10 flex-1">
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-navy-900 border-2 border-white/10 flex items-center justify-center font-display text-2xl font-bold text-teal-400 mb-6 shadow-xl">
                  0{i + 1}
                </div>
                <h4 className="font-bold text-white mb-2">{s.title.split(" — ")[1] || s.title}</h4>
                <p className="text-xs text-white/50">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  const { promptPurchase } = useWhatsAppGate();
  
  return (
    <section className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-brand-600/10 to-transparent" />
      <div className="max-w-3xl mx-auto px-5 text-center relative z-10">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Need Professional Support?
          </h2>
          <p className="text-lg text-white/70 mb-10">
            Whether you need help with Tax, GST, Corporate Compliance, Accounting, HR, Insurance or Finance, JSKA is here to help. Tell us what you need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <CTA onClick={promptPurchase} variant="primary" className="w-full sm:w-auto px-8 py-4">Book a Consultation →</CTA>
            <CTA onClick={promptPurchase} variant="ghost" className="w-full sm:w-auto px-8 py-4">Contact JSKA →</CTA>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
