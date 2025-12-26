import { AlertCircle } from "lucide-react";

export function WhyThisMatters() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-blue-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Why This Matters</h2>
        
        <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
          <div className="flex items-start gap-4 mb-6">
            <AlertCircle className="size-8 text-blue-600 flex-shrink-0 mt-1" />
            <p className="text-2xl text-gray-800 font-medium">
              Renting shouldn't feel like a gamble.
            </p>
          </div>
          
          <div className="space-y-6 ml-12">
            <div className="border-l-4 border-green-500 pl-6 py-2">
              <p className="text-lg text-gray-800">
                Good tenants struggle to stand out.
              </p>
            </div>
            
            <div className="border-l-4 border-purple-500 pl-6 py-2">
              <p className="text-lg text-gray-800">
                Good landlords struggle to find trust.
              </p>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t-2 border-gray-200">
            <p className="text-xl text-center text-blue-600 font-semibold">
              We make trust visible — before the lease is signed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
