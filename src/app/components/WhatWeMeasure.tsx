import { Activity, Calendar, MessageSquare, Wrench, FileText } from "lucide-react";

const metrics = [
  {
    icon: Activity,
    title: "Rent payment consistency",
    color: "text-blue-600"
  },
  {
    icon: Calendar,
    title: "Lease completion history",
    color: "text-green-600"
  },
  {
    icon: MessageSquare,
    title: "Communication responsiveness",
    color: "text-purple-600"
  },
  {
    icon: Wrench,
    title: "Maintenance handling timelines",
    color: "text-orange-600"
  },
  {
    icon: FileText,
    title: "Documented lease issues",
    color: "text-red-600"
  }
];

export function WhatWeMeasure() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
          What We Measure <span className="text-gray-600">(Not Who You Are)</span>
        </h2>
        <p className="text-lg text-gray-700 text-center mb-12 max-w-2xl mx-auto">
          We focus on behavior, not personal traits.
        </p>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="flex items-start gap-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <Icon className={`size-6 ${metric.color} flex-shrink-0 mt-1`} />
                <p className="text-gray-800">{metric.title}</p>
              </div>
            );
          })}
        </div>
        
        <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
          <p className="text-gray-800 font-medium">
            All data is objective, verifiable, and time-bound.
          </p>
        </div>
      </div>
    </section>
  );
}
