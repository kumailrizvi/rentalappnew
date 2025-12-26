import { UserPlus, ToggleRight, Users } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const steps = [
  {
    icon: UserPlus,
    number: "1",
    title: "Create a Verified Profile",
    description: "Tenants and landlords build a profile using past rental experiences, verified through references and documentation.",
    footer: "No opinions. No anonymous reviews. Just real history."
  },
  {
    icon: ToggleRight,
    number: "2",
    title: "Turn On \"Looking\" Mode",
    description: "When you're ready:",
    points: [
      "Tenants toggle \"Looking for a place\"",
      "Landlords toggle \"Looking for tenants\""
    ],
    footer: "This signals active intent and unlocks discovery."
  },
  {
    icon: Users,
    number: "3",
    title: "Discover Better Matches",
    description: "We surface compatible options based on:",
    points: [
      "Rental behavior",
      "Communication history",
      "Lease completion patterns",
      "Responsiveness and reliability"
    ],
    footer: "You see who aligns with how you rent or manage, not who shouts the loudest."
  }
];

export function HowItWorks() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">How It Works</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="border-2 hover:border-blue-600 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center justify-center size-12 rounded-full bg-blue-600 text-white font-bold text-xl">
                      {step.number}
                    </div>
                    <Icon className="size-8 text-blue-600" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-700 mb-3">{step.description}</p>
                  
                  {step.points && (
                    <ul className="space-y-2 mb-3">
                      {step.points.map((point, i) => (
                        <li key={i} className="text-gray-700 flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  <p className="text-sm text-gray-600 italic mt-4 pt-4 border-t border-gray-200">
                    {step.footer}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
