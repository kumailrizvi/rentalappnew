import { Home, User, Search, Settings, Bell } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";

interface DashboardNavProps {
  userType: "tenant" | "landlord";
  isLooking: boolean;
  onToggleLooking: (value: boolean) => void;
  onNavigate?: (view: "dashboard" | "discover" | "my-profile") => void;
  currentView?: string;
}

export function DashboardNav({ userType, isLooking, onToggleLooking, onNavigate, currentView }: DashboardNavProps) {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate?.("dashboard")}>
            <Home className="size-6 text-blue-600" />
            <span className="font-semibold text-xl">RentTrust</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Button 
              variant={currentView === "discover" ? "default" : "ghost"} 
              className="gap-2"
              onClick={() => onNavigate?.("discover")}
            >
              <Search className="size-4" />
              Discover
            </Button>
            <Button 
              variant={currentView === "my-profile" ? "default" : "ghost"} 
              className="gap-2"
              onClick={() => onNavigate?.("my-profile")}
            >
              <User className="size-4" />
              My Profile
            </Button>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
            <span className="text-sm font-medium text-gray-700">
              {userType === "tenant" ? "Looking for a place" : "Looking for tenants"}
            </span>
            <Switch checked={isLooking} onCheckedChange={onToggleLooking} />
            {isLooking && (
              <Badge className="bg-green-500">Active</Badge>
            )}
          </div>
          
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="size-5" />
            <span className="absolute top-0 right-0 size-2 bg-red-500 rounded-full"></span>
          </Button>
          
          <Button variant="ghost" size="icon">
            <Settings className="size-5" />
          </Button>
          
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
              {userType === "tenant" ? "T" : "L"}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}