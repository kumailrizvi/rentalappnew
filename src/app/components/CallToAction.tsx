import { Button } from "./ui/button";
import { ArrowRight, UserPlus, FileSearch } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface CallToActionProps {
  onTenantSignup?: () => void;
  onLandlordSignup?: () => void;
}

export function CallToAction({ onTenantSignup, onLandlordSignup }: CallToActionProps) {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Ready to Change How You Rent?
        </h2>
        <p className="text-xl text-center text-blue-100 mb-12 max-w-2xl mx-auto">
          Join the platform where trust meets transparency
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <Card className="bg-white text-gray-900 hover:shadow-xl transition-shadow">
            <CardContent className="p-6 flex flex-col items-center text-center h-full">
              <div className="p-4 rounded-full mb-4 bg-blue-600">
                <UserPlus className="size-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">I'm a Tenant</h3>
              <p className="text-gray-600 mb-6 flex-grow">Create your verified profile and stand out to quality landlords</p>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white w-full"
                onClick={onTenantSignup}
              >
                Create Tenant Profile
                <ArrowRight className="size-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white text-gray-900 hover:shadow-xl transition-shadow">
            <CardContent className="p-6 flex flex-col items-center text-center h-full">
              <div className="p-4 rounded-full mb-4 bg-green-600">
                <FileSearch className="size-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">I'm a Landlord</h3>
              <p className="text-gray-600 mb-6 flex-grow">Find quality tenants and list your properties with confidence</p>
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white w-full"
                onClick={onLandlordSignup}
              >
                Create Landlord Profile
                <ArrowRight className="size-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-blue-100 text-sm">
            🇨🇦 Proudly building a fairer rental market for all Canadians
          </p>
        </div>
      </div>
    </section>
  );
}