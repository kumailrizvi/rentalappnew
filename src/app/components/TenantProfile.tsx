import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import {
  CheckCircle,
  MapPin,
  Calendar,
  DollarSign,
  MessageSquare,
  Star,
  TrendingUp,
  Clock,
  Shield,
  FileText,
  ArrowLeft
} from "lucide-react";

interface TenantProfileProps {
  onBack?: () => void;
}

export function TenantProfile({ onBack }: TenantProfileProps) {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Back Button */}
        {onBack && (
          <Button variant="ghost" onClick={onBack} className="gap-2">
            <ArrowLeft className="size-4" />
            Back to Dashboard
          </Button>
        )}

        {/* Profile Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-6">
              <div className="size-24 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white text-3xl font-bold">
                AR
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl font-bold text-gray-900">Alex Rivera</h1>
                      <Badge className="bg-green-600 gap-1">
                        <CheckCircle className="size-3" />
                        Verified Tenant
                      </Badge>
                      <Badge className="bg-blue-600">
                        Actively Looking
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="size-4" />
                        <span>Toronto, ON</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="size-4" />
                        <span>Move-in: May 1, 2025</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="size-4" />
                        <span>Budget: $1,800-2,200/mo</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="size-5 text-yellow-500 fill-yellow-500" />
                      <span className="text-2xl font-bold text-gray-900">96</span>
                      <span className="text-gray-600">Tenant Trust Score</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button className="gap-2 bg-purple-600 hover:bg-purple-700">
                      <MessageSquare className="size-4" />
                      Send Message
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <FileText className="size-4" />
                      Request Info
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics Overview */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center size-12 rounded-full bg-green-100 mb-3">
                  <CheckCircle className="size-6 text-green-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">100%</p>
                <p className="text-sm text-gray-600">Payment Consistency</p>
                <p className="text-xs text-gray-500 mt-1">36 months on-time</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center size-12 rounded-full bg-blue-100 mb-3">
                  <Clock className="size-6 text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">2.4h</p>
                <p className="text-sm text-gray-600">Avg Response Time</p>
                <p className="text-xs text-gray-500 mt-1">94% comm. score</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center size-12 rounded-full bg-purple-100 mb-3">
                  <TrendingUp className="size-6 text-purple-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">3/3</p>
                <p className="text-sm text-gray-600">Leases Completed</p>
                <p className="text-xs text-gray-500 mt-1">100% completion rate</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center size-12 rounded-full bg-yellow-100 mb-3">
                  <Shield className="size-6 text-yellow-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">0</p>
                <p className="text-sm text-gray-600">Late Payments</p>
                <p className="text-xs text-gray-500 mt-1">Perfect record</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Detailed Payment History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="size-5 text-green-600" />
                Payment History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">Overall Payment Score</p>
                    <p className="text-sm text-gray-600">Based on 36 months of data</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">100%</p>
                    <p className="text-xs text-gray-600">On-time</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="border-l-4 border-green-500 pl-4 py-2">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-gray-900">Current Lease</p>
                      <Badge className="bg-green-600">Active</Badge>
                    </div>
                    <p className="text-sm text-gray-600">$1,850/month • 12 months paid on-time</p>
                    <p className="text-xs text-gray-500">Jan 2024 - Present</p>
                  </div>

                  <div className="border-l-4 border-green-500 pl-4 py-2">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-gray-900">Previous Lease</p>
                      <Badge variant="outline">Completed</Badge>
                    </div>
                    <p className="text-sm text-gray-600">$1,700/month • 12 months paid on-time</p>
                    <p className="text-xs text-gray-500">Jan 2023 - Dec 2023</p>
                  </div>

                  <div className="border-l-4 border-green-500 pl-4 py-2">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-gray-900">First Lease</p>
                      <Badge variant="outline">Completed</Badge>
                    </div>
                    <p className="text-sm text-gray-600">$1,600/month • 12 months paid on-time</p>
                    <p className="text-xs text-gray-500">Jan 2022 - Dec 2022</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Communication & Behavior */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="size-5 text-blue-600" />
                Communication & Behavior
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Response Rate</span>
                    <span className="text-sm font-semibold text-blue-600">98%</span>
                  </div>
                  <Progress value={98} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">Responds to 98% of messages within 24 hours</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Average Response Time</span>
                    <span className="text-sm font-semibold text-blue-600">2.4 hours</span>
                  </div>
                  <Progress value={85} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">Faster than 76% of tenants</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Maintenance Cooperation</span>
                    <span className="text-sm font-semibold text-blue-600">96%</span>
                  </div>
                  <Progress value={96} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">Excellent cooperation during maintenance</p>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Communication Highlights</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="size-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Always provides advance notice for maintenance access</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="size-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Reports maintenance issues promptly and clearly</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="size-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Professional and respectful in all communications</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Lease History Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="size-5 text-purple-600" />
              Verified Lease History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">36</p>
                  <p className="text-sm text-gray-600">Months of History</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">3</p>
                  <p className="text-sm text-gray-600">Completed Leases</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">3</p>
                  <p className="text-sm text-gray-600">Different Landlords</p>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Period</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Property Type</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Monthly Rent</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Duration</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Payment Record</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900">Jan 2024 - Present</td>
                      <td className="px-4 py-3 text-sm text-gray-600">2BR Apartment</td>
                      <td className="px-4 py-3 text-sm text-gray-900 font-medium">$1,850</td>
                      <td className="px-4 py-3 text-sm text-gray-600">12 months</td>
                      <td className="px-4 py-3">
                        <Badge className="bg-green-600">12/12 On-time</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge className="bg-blue-600">Active</Badge>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900">Jan 2023 - Dec 2023</td>
                      <td className="px-4 py-3 text-sm text-gray-600">1BR Apartment</td>
                      <td className="px-4 py-3 text-sm text-gray-900 font-medium">$1,700</td>
                      <td className="px-4 py-3 text-sm text-gray-600">12 months</td>
                      <td className="px-4 py-3">
                        <Badge className="bg-green-600">12/12 On-time</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline">Completed</Badge>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900">Jan 2022 - Dec 2022</td>
                      <td className="px-4 py-3 text-sm text-gray-600">Studio</td>
                      <td className="px-4 py-3 text-sm text-gray-900 font-medium">$1,600</td>
                      <td className="px-4 py-3 text-sm text-gray-600">12 months</td>
                      <td className="px-4 py-3">
                        <Badge className="bg-green-600">12/12 On-time</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline">Completed</Badge>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Verification & Compliance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="size-5 text-green-600" />
              Verification & Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 mb-3">Verified Information</h4>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="size-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Identity Verified</p>
                    <p className="text-xs text-gray-600">Government ID confirmed</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="size-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Rental History Verified</p>
                    <p className="text-xs text-gray-600">All landlord references confirmed</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="size-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Payment Records Verified</p>
                    <p className="text-xs text-gray-600">Bank statements reviewed</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Compliance Notes</h4>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-gray-700 mb-3">
                    All information displayed complies with Canadian human rights and privacy legislation:
                  </p>
                  <ul className="space-y-2 text-xs text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Only verified rental behavior and payment history shown</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>No protected characteristics or personal information disclosed</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Data collected with explicit tenant consent</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Complies with Ontario RTA and federal privacy laws</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
