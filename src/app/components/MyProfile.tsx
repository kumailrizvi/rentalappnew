import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Progress } from "./ui/progress";
import {
  CheckCircle,
  MapPin,
  DollarSign,
  Calendar,
  Star,
  Edit,
  Save,
  X,
  Upload,
  Shield,
  AlertCircle
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface MyProfileProps {
  userType: "tenant" | "landlord";
}

export function MyProfile({ userType }: MyProfileProps) {
  const [isEditing, setIsEditing] = useState(false);

  if (userType === "tenant") {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Profile Header */}
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">My Tenant Profile</h1>
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant={isEditing ? "outline" : "default"}
              className="gap-2"
            >
              {isEditing ? (
                <>
                  <X className="size-4" />
                  Cancel
                </>
              ) : (
                <>
                  <Edit className="size-4" />
                  Edit Profile
                </>
              )}
            </Button>
          </div>

          {/* Profile Status */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-6">
                <div className="relative">
                  <div className="size-24 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white text-3xl font-bold">
                    AR
                  </div>
                  {isEditing && (
                    <Button size="sm" className="absolute -bottom-2 -right-2 rounded-full size-8 p-0">
                      <Upload className="size-4" />
                    </Button>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {isEditing ? (
                      <Input defaultValue="Alex Rivera" className="max-w-xs" />
                    ) : (
                      <h2 className="text-2xl font-bold text-gray-900">Alex Rivera</h2>
                    )}
                    <Badge className="bg-green-600 gap-1">
                      <CheckCircle className="size-3" />
                      Verified
                    </Badge>
                    <Badge className="bg-blue-600">Actively Looking</Badge>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Star className="size-5 text-yellow-500 fill-yellow-500" />
                    <span className="text-2xl font-bold text-gray-900">96</span>
                    <span className="text-gray-600">Trust Score</span>
                  </div>

                  <p className="text-sm text-gray-600">
                    Member since January 2022 • Profile views: 23
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Search Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="size-5 text-blue-600" />
                Search Preferences
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="location">Preferred Location</Label>
                  {isEditing ? (
                    <Select defaultValue="toronto">
                      <SelectTrigger id="location">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="toronto">Toronto, ON</SelectItem>
                        <SelectItem value="vancouver">Vancouver, BC</SelectItem>
                        <SelectItem value="montreal">Montreal, QC</SelectItem>
                        <SelectItem value="ottawa">Ottawa, ON</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="text-gray-900 font-medium">Toronto, ON</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="movein">Target Move-in Date</Label>
                  {isEditing ? (
                    <Input id="movein" type="date" defaultValue="2025-05-01" />
                  ) : (
                    <p className="text-gray-900 font-medium">May 1, 2025</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget-min">Budget Range</Label>
                  {isEditing ? (
                    <div className="flex gap-2">
                      <Input id="budget-min" type="number" defaultValue="1800" placeholder="Min" />
                      <Input id="budget-max" type="number" defaultValue="2200" placeholder="Max" />
                    </div>
                  ) : (
                    <p className="text-gray-900 font-medium">$1,800 - $2,200/month</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bedrooms">Bedrooms</Label>
                  {isEditing ? (
                    <Select defaultValue="2">
                      <SelectTrigger id="bedrooms">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="studio">Studio</SelectItem>
                        <SelectItem value="1">1 Bedroom</SelectItem>
                        <SelectItem value="2">2 Bedrooms</SelectItem>
                        <SelectItem value="3">3+ Bedrooms</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="text-gray-900 font-medium">2 Bedrooms</p>
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="mt-6">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any specific preferences or requirements..."
                    className="mt-2"
                    rows={3}
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Verified Rental Performance */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Shield className="size-5 text-green-600" />
                  Your Verified Performance
                </CardTitle>
                <Badge variant="outline" className="text-green-700 border-green-700">
                  All data verified
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-gray-700">Payment Consistency</p>
                    <CheckCircle className="size-5 text-green-600" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">100%</p>
                  <Progress value={100} className="h-2 mb-2" />
                  <p className="text-xs text-gray-600">36 months on-time payments</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-gray-700">Communication</p>
                    <CheckCircle className="size-5 text-blue-600" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">94%</p>
                  <Progress value={94} className="h-2 mb-2" />
                  <p className="text-xs text-gray-600">Avg response: 2.4 hours</p>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-gray-700">Lease Completion</p>
                    <CheckCircle className="size-5 text-purple-600" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">100%</p>
                  <Progress value={100} className="h-2 mb-2" />
                  <p className="text-xs text-gray-600">3 of 3 leases completed</p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-start gap-3">
                  <AlertCircle className="size-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">How to Improve Your Score</p>
                    <p className="text-sm text-gray-700">
                      Your score is excellent! Keep maintaining on-time payments and quick response times to stay at the top of landlord searches.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rental History */}
          <Card>
            <CardHeader>
              <CardTitle>Your Rental History (Read-Only)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900">Current Lease</p>
                      <p className="text-sm text-gray-600">Jan 2024 - Present</p>
                    </div>
                    <Badge className="bg-green-600">Active</Badge>
                  </div>
                  <p className="text-sm text-gray-700">$1,850/month • 2BR Apartment</p>
                  <p className="text-xs text-gray-600 mt-1">✓ 12 months on-time payments</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900">Previous Lease</p>
                      <p className="text-sm text-gray-600">Jan 2023 - Dec 2023</p>
                    </div>
                    <Badge variant="outline">Completed</Badge>
                  </div>
                  <p className="text-sm text-gray-700">$1,700/month • 1BR Apartment</p>
                  <p className="text-xs text-gray-600 mt-1">✓ 12 months on-time payments</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900">First Lease</p>
                      <p className="text-sm text-gray-600">Jan 2022 - Dec 2022</p>
                    </div>
                    <Badge variant="outline">Completed</Badge>
                  </div>
                  <p className="text-sm text-gray-700">$1,600/month • Studio</p>
                  <p className="text-xs text-gray-600 mt-1">✓ 12 months on-time payments</p>
                </div>
              </div>

              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Note:</strong> Rental history is automatically verified and cannot be edited. Contact support if you believe there's an error.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Privacy & Visibility */}
          <Card>
            <CardHeader>
              <CardTitle>Privacy & Visibility Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Show me in landlord searches</p>
                    <p className="text-sm text-gray-600">Make your profile visible to verified landlords</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Allow direct messages</p>
                    <p className="text-sm text-gray-600">Let landlords contact you directly</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Show "Actively Looking" badge</p>
                    <p className="text-sm text-gray-600">Increase visibility to landlords with available properties</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              </div>
            </CardContent>
          </Card>

          {isEditing && (
            <div className="flex gap-3">
              <Button className="flex-1 gap-2" onClick={() => setIsEditing(false)}>
                <Save className="size-4" />
                Save Changes
              </Button>
              <Button variant="outline" className="flex-1" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Landlord Profile
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Profile Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">My Landlord Profile</h1>
          <Button
            onClick={() => setIsEditing(!isEditing)}
            variant={isEditing ? "outline" : "default"}
            className="gap-2"
          >
            {isEditing ? (
              <>
                <X className="size-4" />
                Cancel
              </>
            ) : (
              <>
                <Edit className="size-4" />
                Edit Profile
              </>
            )}
          </Button>
        </div>

        {/* Profile Status */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-6">
              <div className="relative">
                <div className="size-24 rounded-full bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center text-white text-3xl font-bold">
                  SC
                </div>
                {isEditing && (
                  <Button size="sm" className="absolute -bottom-2 -right-2 rounded-full size-8 p-0">
                    <Upload className="size-4" />
                  </Button>
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {isEditing ? (
                    <Input defaultValue="Sarah Chen" className="max-w-xs" />
                  ) : (
                    <h2 className="text-2xl font-bold text-gray-900">Sarah Chen</h2>
                  )}
                  <Badge className="bg-green-600 gap-1">
                    <CheckCircle className="size-3" />
                    Verified
                  </Badge>
                  <Badge className="bg-blue-600">1 Active Listing</Badge>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <Star className="size-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-2xl font-bold text-gray-900">94</span>
                  <span className="text-gray-600">Trust Score</span>
                </div>

                <p className="text-sm text-gray-600">
                  Landlord since March 2021 • 3 Properties • Profile views: 45
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Business Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="size-5 text-blue-600" />
              Business Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="business-name">Business/Individual Name</Label>
                {isEditing ? (
                  <Input id="business-name" defaultValue="Sarah Chen Properties" />
                ) : (
                  <p className="text-gray-900 font-medium">Sarah Chen Properties</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="operating-location">Primary Operating Location</Label>
                {isEditing ? (
                  <Select defaultValue="toronto">
                    <SelectTrigger id="operating-location">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="toronto">Toronto, ON</SelectItem>
                      <SelectItem value="vancouver">Vancouver, BC</SelectItem>
                      <SelectItem value="montreal">Montreal, QC</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <p className="text-gray-900 font-medium">Toronto, ON</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="properties">Number of Properties</Label>
                <p className="text-gray-900 font-medium">3 Properties</p>
                <p className="text-xs text-gray-500">Verified through ownership records</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Years of Experience</Label>
                <p className="text-gray-900 font-medium">4 Years</p>
                <p className="text-xs text-gray-500">Since March 2021</p>
              </div>
            </div>

            {isEditing && (
              <div className="mt-6">
                <Label htmlFor="bio">Professional Bio (Optional)</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell tenants about your approach to property management..."
                  className="mt-2"
                  rows={4}
                  defaultValue="Professional property manager with a focus on responsive maintenance and clear communication. All properties are well-maintained and meet current safety standards."
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Verified Performance Metrics */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Shield className="size-5 text-green-600" />
                Your Verified Performance
              </CardTitle>
              <Badge variant="outline" className="text-green-700 border-green-700">
                All data verified
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-700">Maintenance Score</p>
                  <CheckCircle className="size-5 text-green-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">95%</p>
                <Progress value={95} className="h-2 mb-2" />
                <p className="text-xs text-gray-600">Avg response: 4.2 hours</p>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-700">Communication</p>
                  <CheckCircle className="size-5 text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">92%</p>
                <Progress value={92} className="h-2 mb-2" />
                <p className="text-xs text-gray-600">Avg response: 1.8 hours</p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-700">Tenant Satisfaction</p>
                  <CheckCircle className="size-5 text-purple-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">4.7/5</p>
                <Progress value={94} className="h-2 mb-2" />
                <p className="text-xs text-gray-600">Based on tenant feedback</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-start gap-3">
                <AlertCircle className="size-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900 mb-1">How to Improve Your Score</p>
                  <p className="text-sm text-gray-700">
                    Excellent performance! To maintain your high rating, continue providing quick responses and timely maintenance.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Property Portfolio */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>My Properties</CardTitle>
              {isEditing && (
                <Button size="sm" variant="outline">+ Add Property</Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-4 border-2 border-blue-200 rounded-lg bg-blue-50">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">123 Queen St W, Unit 405</p>
                    <p className="text-sm text-gray-600">Downtown Toronto</p>
                  </div>
                  <Badge className="bg-green-600">Available</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-700">
                  <span>2 Bed • 1 Bath</span>
                  <span className="font-semibold text-blue-600">$2,100/month</span>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">456 Bloor St E, Unit 202</p>
                    <p className="text-sm text-gray-600">The Annex</p>
                  </div>
                  <Badge variant="outline">Occupied</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-700">
                  <span>1 Bed • 1 Bath</span>
                  <span className="font-semibold">$1,850/month</span>
                  <span className="text-xs text-gray-500">Lease ends: Aug 2025</span>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">789 College St, Unit 1</p>
                    <p className="text-sm text-gray-600">Little Italy</p>
                  </div>
                  <Badge variant="outline">Occupied</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-700">
                  <span>3 Bed • 2 Bath</span>
                  <span className="font-semibold">$2,600/month</span>
                  <span className="text-xs text-gray-500">Lease ends: Dec 2025</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Visibility */}
        <Card>
          <CardHeader>
            <CardTitle>Privacy & Visibility Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Show me in tenant searches</p>
                  <p className="text-sm text-gray-600">Make your profile visible to verified tenants</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Allow direct messages</p>
                  <p className="text-sm text-gray-600">Let tenants contact you directly</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Show available listings</p>
                  <p className="text-sm text-gray-600">Display your available properties to tenants</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
            </div>
          </CardContent>
        </Card>

        {isEditing && (
          <div className="flex gap-3">
            <Button className="flex-1 gap-2" onClick={() => setIsEditing(false)}>
              <Save className="size-4" />
              Save Changes
            </Button>
            <Button variant="outline" className="flex-1" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
