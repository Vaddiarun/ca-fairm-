import React from "react";
import { Reveal, CTA, SectionHead } from "./ui.jsx";
import Icon from "./Icon.jsx";
import { SERVICES_TABS } from "../servicesData.js";
import { useWhatsAppGate } from "./WhatsAppGate.jsx";

export default function ServicesTabs({ activeTab, setActiveTab }) {
  const { promptPurchase } = useWhatsAppGate();

  const currentTab = SERVICES_TABS.find((t) => t.id === activeTab) || SERVICES_TABS[0];

  return (
    <section id="services-tabs" className="relative py-24 border-t border-white/10 bg-navy-950 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-[40rem] h-[40rem] bg-brand-500/10 blur-[100px] rounded-full opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-5">
        <SectionHead kicker="Comprehensive Services" title="More Than Just Tax" sub="Expert support across multiple business verticals to keep you compliant and growing." />

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-12 pb-4 snap-x border-b border-white/10">
          {SERVICES_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`snap-start whitespace-nowrap px-5 py-3 rounded-t-xl font-bold transition-all border-b-2 ${
                activeTab === tab.id
                  ? "text-teal-400 border-teal-400 bg-white/5"
                  : "text-white/50 border-transparent hover:text-white/80 hover:bg-white/5"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-16 animate-fade-in" key={activeTab}>
          {/* Hero Section of Tab */}
          <Reveal>
            <div className="grid md:grid-cols-2 gap-10 items-center bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-12">
              <div>
                <h3 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-4">
                  {currentTab.hero.title}
                </h3>
                <p className="text-lg text-white/80 font-medium mb-3">
                  {currentTab.hero.subtitle}
                </p>
                <p className="text-white/60 mb-8">
                  {currentTab.hero.desc}
                </p>
                <div className="flex flex-wrap gap-4">
                  <CTA onClick={promptPurchase} variant="teal">{currentTab.hero.primaryCta}</CTA>
                  <CTA onClick={promptPurchase} variant="ghost" icon="whatsapp">{currentTab.hero.secondaryCta}</CTA>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Sub-services Grid */}
          <div>
            <h4 className="text-xl font-bold text-white mb-8 border-l-4 border-teal-400 pl-4">Our Services</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {currentTab.services.map((svc, i) => (
                <Reveal key={i} delay={i * 50}>
                  <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 h-full hover:bg-white/[0.04] transition-colors">
                    <h5 className="font-bold text-teal-300 mb-2">{svc.title}</h5>
                    <p className="text-sm text-white/60 leading-relaxed">{svc.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Extras */}
          <div className="grid md:grid-cols-2 gap-8">
            {currentTab.extras.map((extra, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="bg-navy-900/50 border border-white/10 rounded-3xl p-8 h-full">
                  <h4 className="font-display text-2xl font-bold text-white mb-2">{extra.title}</h4>
                  {extra.subtitle && <p className="text-white/80 font-medium mb-4">{extra.subtitle}</p>}
                  {extra.desc && <p className="text-sm text-white/60 mb-5">{extra.desc}</p>}
                  
                  {extra.list && (
                    <ul className="space-y-3 mb-6">
                      {extra.list.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-white/70">
                          <Icon name="check" className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {extra.items && extra.type === "list" && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {extra.items.map((item, idx) => (
                        <span key={idx} className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-white/70">
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  {extra.items && extra.type === "features" && (
                    <ul className="space-y-4 mt-4">
                      {extra.items.map((item, idx) => (
                        <li key={idx} className="bg-white/5 rounded-xl p-4 border border-white/5">
                          <strong className="block text-teal-300 text-sm mb-1">{item.title}</strong>
                          <span className="text-xs text-white/60">{item.desc}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {extra.cta && (
                    <div className="mt-6">
                      <CTA onClick={promptPurchase} variant="ghost" className="text-xs py-2">{extra.cta}</CTA>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Final CTA for this tab */}
          <Reveal>
            <div className="bg-gradient-to-br from-brand-600/20 to-teal-500/20 border border-teal-500/30 rounded-3xl p-10 text-center">
              <h3 className="font-display text-2xl font-bold text-white mb-3">{currentTab.finalCta.title}</h3>
              <p className="text-white/70 mb-8 max-w-2xl mx-auto">{currentTab.finalCta.desc}</p>
              <CTA onClick={promptPurchase} variant="teal">{currentTab.finalCta.btn}</CTA>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
