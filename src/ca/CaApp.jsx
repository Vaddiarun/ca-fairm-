import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import "./ca.css";
import Nav from "./components/Nav.jsx";
import Hero, { Marquee } from "./components/Hero.jsx";
import Plans, { WideCards } from "./components/Plans.jsx";
import Advisory from "./components/Advisory.jsx";
import WhyUs from "./components/WhyUs.jsx";
import Contact, { Footer, FloatWA } from "./components/Contact.jsx";
import { BuyModalProvider } from "./components/BuyModal.jsx";
import { WhatsAppGateProvider } from "./components/WhatsAppGate.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ServiceDetailPage from "./pages/ServiceDetailPage.jsx";
import { 
  NewServicesSection, 
  CustomerNeedSection, 
  WhoWeServeSection, 
  WhyJskaSection, 
  HowItWorksSection, 
  FinalCtaSection 
} from "./components/HomepageSections.jsx";

// ── Public landing page ─────────────────────────────────────────────────────
function LandingPage() {
  return (
    <WhatsAppGateProvider>
      <BuyModalProvider>
        <div className="relative min-h-screen bg-navy-950 text-white overflow-x-hidden">
          <Nav />
          <main>
            <Hero />
            <Marquee />
            
            <NewServicesSection />
            <CustomerNeedSection />
            <WhoWeServeSection />
            <HowItWorksSection />
            <WhyJskaSection />

            <Plans />
            <WideCards />
            <Advisory />
            <WhyUs />
            
            <FinalCtaSection />
            <Contact />
          </main>
          <Footer />
          <FloatWA />
        </div>
      </BuyModalProvider>
    </WhatsAppGateProvider>
  );
}

// The CA & tax site, mounted by the main app at /ca-firm/*
export default function CaApp() {
  // CA pages use a dark page background and their own fonts and title
  useEffect(() => {
    const prevTitle = document.title;
    document.body.classList.add("ca-body");
    document.title = "JSK Integrated Consulting — Expert ITR Filing, Tax Planning & Advisory";
    return () => {
      document.body.classList.remove("ca-body");
      document.title = prevTitle;
    };
  }, []);

  return (
    <Routes>
      {/* Public */}
      <Route index element={<LandingPage />} />
      <Route
        path="services/:serviceId"
        element={
          <WhatsAppGateProvider>
            <BuyModalProvider>
              <ServiceDetailPage />
            </BuyModalProvider>
          </WhatsAppGateProvider>
        }
      />

      {/* Admin auth */}
      <Route path="admin/login" element={<LoginPage />} />

      {/* Protected admin area */}
      <Route
        path="admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Anything else under /ca-firm goes to the CA home */}
      <Route path="*" element={<Navigate to="/ca-firm" replace />} />
    </Routes>
  );
}
