import { MapPin, Shield, Scale } from "lucide-react";

const principles = [
  {
    icon: Shield,
    text: "Respect Canadian housing and human rights laws"
  },
  {
    icon: Scale,
    text: "Avoid discriminatory signals"
  },
  {
    icon: MapPin,
    text: "Promote transparency and accountability on both sides"
  }
];

export function BuiltForCanada() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-6">
          <MapPin className="size-10 text-red-600" />
          <h2 className="text-4xl font-bold text-gray-900">Built for Canada</h2>
        </div>
        
        <p className="text-xl text-gray-700 text-center mb-12 max-w-2xl mx-auto">
          Housing decisions matter — and so does fairness.
        </p>
        
        <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
          <p className="text-lg text-gray-800 mb-6">Our platform is designed to:</p>
          
          <div className="space-y-4">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <div key={index} className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm">
                  <div className="p-2 bg-red-100 rounded-full">
                    <Icon className="size-6 text-red-600" />
                  </div>
                  <p className="text-gray-800 font-medium">{principle.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
