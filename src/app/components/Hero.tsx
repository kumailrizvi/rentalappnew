import { Button } from "./ui/button";
import { Home } from "lucide-react";

interface HeroProps {
  onTenantSignup?: () => void;
  onLandlordSignup?: () => void;
}

export function Hero({ onTenantSignup, onLandlordSignup }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center mb-6">
          <div className="flex items-center gap-3 text-blue-600">
            <Home className="size-12" />
            <span className="text-2xl font-semibold">RentTrust</span>
          </div>
        </div>
        
        <h1 className="text-center text-5xl md:text-6xl font-bold text-gray-900 mb-6 max-w-4xl mx-auto">
          🏠 A Better Way for Tenants & Landlords to Find Each Other
        </h1>
        
        <p className="text-center text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
          Built on trust. Powered by real rental history.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg"
            onClick={onTenantSignup}
          >
            I'm a Tenant
          </Button>
          <Button 
            size="lg" 
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg"
            onClick={onLandlordSignup}
          >
            I'm a Landlord
          </Button>
        </div>
      </div>
    </section>
  );
}