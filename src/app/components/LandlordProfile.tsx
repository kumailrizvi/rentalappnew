import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import {
  CheckCircle,
  MapPin,
  Home,
  MessageSquare,
  Star,
  Clock,
  Shield,
  FileText,
  ArrowLeft,
  Wrench,
  Users,
  TrendingUp
} from "lucide-react";

interface LandlordProfileProps {
  onBack?: () => void;
}

export function LandlordProfile({ onBack }: LandlordProfileProps) {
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
              <div className="size-24 rounded-full bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center text-white text-3xl font-bold">
                SC
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl font-bold text-gray-900">Sarah Chen</h1>
                      <Badge className="bg-green-600 gap-1">
                        <CheckCircle className="size-3" />
                        Verified Landlord
                      </Badge>
                      <Badge className="bg-blue-600">
                        1 Active Listing
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="size-4" />
                        <span>Toronto, ON</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Home className="size-4" />
                        <span>3 Properties Managed</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="size-4" />
                        <span>12 Completed Leases</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="size-5 text-yellow-500 fill-yellow-500" />
                      <span className="text-2xl font-bold text-gray-900">94</span>
                      <span className="text-gray-600">Landlord Trust Score</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                      <MessageSquare className="size-4" />
                      Contact Landlord
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <Home className="size-4" />
                      View Listings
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
                  <Wrench className="size-6 text-green-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">95%</p>
                <p className="text-sm text-gray-600">Maintenance Score</p>
                <p className="text-xs text-gray-500 mt-1">Avg: 4.2 hours</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center size-12 rounded-full bg-blue-100 mb-3">
                  <Clock className="size-6 text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">1.8h</p>
                <p className="text-sm text-gray-600">Response Time</p>
                <p className="text-xs text-gray-500 mt-1">92% comm. score</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center size-12 rounded-full bg-purple-100 mb-3">
                  <TrendingUp className="size-6 text-purple-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">12/12</p>
                <p className="text-sm text-gray-600">Leases Completed</p>
                <p className="text-xs text-gray-500 mt-1">100% completion rate</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center size-12 rounded-full bg-yellow-100 mb-3">
                  <Star className="size-6 text-yellow-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">4.7</p>
                <p className="text-sm text-gray-600">Tenant Satisfaction</p>
                <p className="text-xs text-gray-500 mt-1">Based on feedback</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Maintenance & Property Care */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="size-5 text-green-600" />
                Maintenance & Property Care
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">Overall Maintenance Score</p>
                    <p className="text-sm text-gray-600">Based on tenant feedback</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">95%</p>
                    <p className="text-xs text-gray-600">Excellent</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Average Response Time</span>
                    <span className="text-sm font-semibold text-green-600">4.2 hours</span>
                  </div>
                  <Progress value={92} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">Faster than 85% of landlords</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Issue Resolution Rate</span>
                    <span className="text-sm font-semibold text-green-600">98%</span>
                  </div>
                  <Progress value={98} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">First-time resolution</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Property Condition</span>
                    <span className="text-sm font-semibold text-green-600">93%</span>
                  </div>
                  <Progress value={93} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">Well-maintained properties</p>
                </div>

                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Maintenance Highlights</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="size-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>24/7 emergency maintenance line available</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="size-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Regular property inspections and preventive maintenance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="size-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Uses licensed and insured contractors</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Communication & Professionalism */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="size-5 text-blue-600" />
                Communication & Professionalism
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Response Rate</span>
                    <span className="text-sm font-semibold text-blue-600">96%</span>
                  </div>
                  <Progress value={96} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">Responds to 96% of messages within 24 hours</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Average Response Time</span>
                    <span className="text-sm font-semibold text-blue-600">1.8 hours</span>
                  </div>
                  <Progress value={88} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">Faster than 82% of landlords</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Professionalism Score</span>
                    <span className="text-sm font-semibold text-blue-600">94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">Based on tenant feedback</p>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Communication Strengths</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="size-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Clear and transparent lease terms</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="size-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Respects tenant privacy and provides proper notice</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="size-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Professional and courteous in all interactions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="size-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Proactive communication about property updates</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Property Portfolio */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Home className="size-5 text-purple-600" />
              Property Portfolio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">3</p>
                  <p className="text-sm text-gray-600">Total Properties</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">1</p>
                  <p className="text-sm text-gray-600">Available Now</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">4</p>
                  <p className="text-sm text-gray-600">Years Experience</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">12</p>
                  <p className="text-sm text-gray-600">Total Leases</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="border rounded-lg p-4 hover:border-blue-400 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="size-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                        <Home className="size-8 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">123 Queen St W, Unit 405</h4>
                        <p className="text-sm text-gray-600">Downtown Toronto</p>
                        <div className="flex items-center gap-3 mt-2 text-sm text-gray-700">
                          <span>2 Bed • 1 Bath</span>
                          <span>•</span>
                          <span className="font-semibold text-blue-600">$2,100/month</span>
                        </div>
                      </div>
                    </div>
                    <Badge className="bg-green-600">Available</Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">View Details</Button>
                    <Button size="sm" variant="outline">Express Interest</Button>
                  </div>
                </div>

                <div className="border rounded-lg p-4 opacity-75">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="size-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                        <Home className="size-8 text-gray-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">456 Bloor St E, Unit 202</h4>
                        <p className="text-sm text-gray-600">The Annex</p>
                        <div className="flex items-center gap-3 mt-2 text-sm text-gray-700">
                          <span>1 Bed • 1 Bath</span>
                          <span>•</span>
                          <span className="font-semibold">$1,850/month</span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="outline">Occupied</Badge>
                  </div>
                  <p className="text-sm text-gray-600">Current lease expires: Aug 2025</p>
                </div>

                <div className="border rounded-lg p-4 opacity-75">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="size-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                        <Home className="size-8 text-gray-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">789 College St, Unit 1</h4>
                        <p className="text-sm text-gray-600">Little Italy</p>
                        <div className="flex items-center gap-3 mt-2 text-sm text-gray-700">
                          <span>3 Bed • 2 Bath</span>
                          <span>•</span>
                          <span className="font-semibold">$2,600/month</span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="outline">Occupied</Badge>
                  </div>
                  <p className="text-sm text-gray-600">Current lease expires: Dec 2025</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tenant Satisfaction History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="size-5 text-purple-600" />
              Tenant Satisfaction History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="size-5 text-yellow-600 fill-yellow-600" />
                    <span className="text-2xl font-bold text-gray-900">4.7/5.0</span>
                  </div>
                  <p className="text-sm text-gray-600">Overall Satisfaction</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900 mb-1">91%</p>
                  <p className="text-sm text-gray-600">Would Rent Again</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900 mb-1">100%</p>
                  <p className="text-sm text-gray-600">Lease Completion Rate</p>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Metric</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Score</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">Maintenance Responsiveness</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Progress value={95} className="w-24 h-2" />
                          <span className="text-sm font-medium">95%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge className="bg-green-600">Excellent</Badge>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">Communication Quality</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Progress value={92} className="w-24 h-2" />
                          <span className="text-sm font-medium">92%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge className="bg-green-600">Excellent</Badge>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">Respect for Privacy</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Progress value={96} className="w-24 h-2" />
                          <span className="text-sm font-medium">96%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge className="bg-green-600">Excellent</Badge>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">Property Condition</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Progress value={93} className="w-24 h-2" />
                          <span className="text-sm font-medium">93%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge className="bg-green-600">Excellent</Badge>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">Fair Treatment</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Progress value={94} className="w-24 h-2" />
                          <span className="text-sm font-medium">94%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge className="bg-green-600">Excellent</Badge>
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
              Verification & Legal Compliance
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
                    <p className="text-xs text-gray-600">Government ID and property ownership confirmed</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="size-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Property Ownership Verified</p>
                    <p className="text-xs text-gray-600">All properties legally registered</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="size-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Tenant References Verified</p>
                    <p className="text-xs text-gray-600">All satisfaction scores confirmed</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="size-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Insurance & Licensing</p>
                    <p className="text-xs text-gray-600">Current liability insurance verified</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Legal Compliance</h4>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-gray-700 mb-3">
                    This landlord profile complies with all Canadian housing regulations:
                  </p>
                  <ul className="space-y-2 text-xs text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Adheres to Ontario Residential Tenancies Act (RTA)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>All properties meet provincial safety standards</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Complies with human rights legislation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Follows proper notice and eviction procedures</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Maintains required property insurance</span>
                    </li>
                  </ul>
                </div>
                
                <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm font-semibold text-gray-900 mb-2">RTA Compliance Record</p>
                  <div className="space-y-2 text-xs text-gray-700">
                    <div className="flex items-center justify-between">
                      <span>Landlord-Tenant Board Cases</span>
                      <Badge className="bg-green-600 text-xs">0 Filed</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Proper Notice Given</span>
                      <Badge className="bg-green-600 text-xs">100%</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Deposit Returns</span>
                      <Badge className="bg-green-600 text-xs">All On-time</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
