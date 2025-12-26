import { useState } from "react";
import { DashboardNav } from "./DashboardNav";
import { TenantDashboard } from "./TenantDashboard";
import { LandlordDashboard } from "./LandlordDashboard";
import { TenantProfile } from "./TenantProfile";
import { LandlordProfile } from "./LandlordProfile";
import { DiscoverPage } from "./DiscoverPage";
import { MyProfile } from "./MyProfile";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export function Dashboard() {
  const [userType, setUserType] = useState<"tenant" | "landlord">("tenant");
  const [isLooking, setIsLooking] = useState(true);
  const [currentView, setCurrentView] = useState<"dashboard" | "discover" | "my-profile" | "tenant-profile" | "landlord-profile">("dashboard");

  const handleViewProfile = (profileType: "tenant" | "landlord") => {
    if (profileType === "tenant") {
      setCurrentView("tenant-profile");
    } else {
      setCurrentView("landlord-profile");
    }
  };

  const handleBackToDashboard = () => {
    setCurrentView("dashboard");
  };

  const handleNavigate = (view: "dashboard" | "discover" | "my-profile") => {
    setCurrentView(view);
  };

  // Render based on current view
  const renderContent = () => {
    switch (currentView) {
      case "tenant-profile":
        return <TenantProfile onBack={handleBackToDashboard} />;
      case "landlord-profile":
        return <LandlordProfile onBack={handleBackToDashboard} />;
      case "discover":
        return <DiscoverPage userType={userType} onViewProfile={() => handleViewProfile(userType === "tenant" ? "landlord" : "tenant")} />;
      case "my-profile":
        return <MyProfile userType={userType} />;
      case "dashboard":
      default:
        return (
          <>
            {/* View Switcher */}
            <div className="bg-white border-b border-gray-200 px-6 py-3">
              <div className="max-w-7xl mx-auto">
                <Tabs value={userType} onValueChange={(value) => setUserType(value as "tenant" | "landlord")}>
                  <TabsList className="bg-gray-100">
                    <TabsTrigger value="tenant" className="gap-2">
                      👤 Tenant View
                    </TabsTrigger>
                    <TabsTrigger value="landlord" className="gap-2">
                      🏢 Landlord View
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </div>

            {userType === "tenant" ? (
              <TenantDashboard onViewProfile={() => handleViewProfile("landlord")} />
            ) : (
              <LandlordDashboard onViewProfile={() => handleViewProfile("tenant")} />
            )}
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNav 
        userType={userType} 
        isLooking={isLooking} 
        onToggleLooking={setIsLooking}
        onNavigate={handleNavigate}
        currentView={currentView}
      />
      {renderContent()}
    </div>
  );
}