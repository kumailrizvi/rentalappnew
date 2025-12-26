import { Routes, Route, useNavigate } from "react-router-dom";
import { Hero } from "./components/Hero";
import { WhatItIs } from "./components/WhatItIs";
import { HowItWorks } from "./components/HowItWorks";
import { WhatMakesItDifferent } from "./components/WhatMakesItDifferent";
import { WhatWeMeasure } from "./components/WhatWeMeasure";
import { BuiltForCanada } from "./components/BuiltForCanada";
import { WhyThisMatters } from "./components/WhyThisMatters";
import { CallToAction } from "./components/CallToAction";
import { Footer } from "./components/Footer";
import { Dashboard } from "./components/Dashboard";
import { TenantSignup } from "./components/TenantSignup";
import { LandlordSignup } from "./components/LandlordSignup";
import { Button } from "./components/ui/button";
import { ArrowLeft } from "lucide-react";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-blue-600 text-white px-6 py-3 text-center">
        <p className="text-sm">
          👋 This is a demo. Want to see the inside?
          <Button
            variant="link"
            onClick={() => navigate("/dashboard")}
            className="text-white underline ml-2 hover:text-blue-100"
          >
            View Dashboard Demo →
          </Button>
        </p>
      </div>

      <Hero
        onTenantSignup={() => navigate("/signup/tenant")}
        onLandlordSignup={() => navigate("/signup/landlord")}
      />
      <WhatItIs />
      <HowItWorks />
      <WhatMakesItDifferent />
      <WhatWeMeasure />
      <BuiltForCanada />
      <WhyThisMatters />
      <CallToAction
        onTenantSignup={() => navigate("/signup/tenant")}
        onLandlordSignup={() => navigate("/signup/landlord")}
      />
      <Footer />
    </div>
  );
}

function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-blue-600 text-white px-6 py-2">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/")}
            className="text-white hover:bg-blue-700 gap-2"
          >
            <ArrowLeft className="size-4" />
            Back to Landing Page
          </Button>
          <span className="text-sm">
            Demo Dashboard - Switch between Tenant and Landlord views below
          </span>
        </div>
      </div>
      <Dashboard />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route
        path="/signup/tenant"
        element={<TenantSignup onComplete={() => (window.location.href = "/dashboard")} onBack={() => (window.location.href = "/")} />}
      />
      <Route
        path="/signup/landlord"
        element={<LandlordSignup onComplete={() => (window.location.href = "/dashboard")} onBack={() => (window.location.href = "/")} />}
      />
      <Route path="/dashboard" element={<DashboardPage />} />
    </Routes>
  );
}
