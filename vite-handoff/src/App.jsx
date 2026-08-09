import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/services/:serviceId"
          element={
            <WhatsAppGateProvider>
              <BuyModalProvider>
                <ServiceDetailPage />
              </BuyModalProvider>
            </WhatsAppGateProvider>
          }
        />

        {/* Admin auth */}
        <Route path="/admin/login" element={<LoginPage />} />

        {/* Protected admin area */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
