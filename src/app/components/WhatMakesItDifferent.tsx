import { UserCheck, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const tenantBenefits = [
  "Build a portable renter profile",
  "Prove reliability beyond credit score",
  "Get recognized for being a good tenant"
];

const landlordBenefits = [
  "Reduce risk before committing",
  "See verified rental patterns",
  "Spend less time screening, more time leasing"
];

export function WhatMakesItDifferent() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">What Makes It Different</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-2 border-green-200 bg-green-50">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-green-600 rounded-full">
                  <UserCheck className="size-6 text-white" />
                </div>
                <CardTitle className="text-2xl text-gray-900">For Tenants</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {tenantBenefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span className="text-gray-800">{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          <Card className="border-2 border-purple-200 bg-purple-50">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-purple-600 rounded-full">
                  <Building2 className="size-6 text-white" />
                </div>
                <CardTitle className="text-2xl text-gray-900">For Landlords</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {landlordBenefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-purple-600 mt-1">✓</span>
                    <span className="text-gray-800">{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
