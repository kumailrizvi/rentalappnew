import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Progress } from "./ui/progress";
import { CheckCircle, ArrowRight, ArrowLeft, Home } from "lucide-react";
import { Badge } from "./ui/badge";

interface TenantSignupProps {
  onComplete?: () => void;
  onBack?: () => void;
}

export function TenantSignup({ onComplete, onBack }: TenantSignupProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete?.();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Button variant="ghost" onClick={onBack} className="mb-4 gap-2">
            <ArrowLeft className="size-4" />
            Back to Home
          </Button>
          <div className="flex items-center gap-2 mb-2">
            <Home className="size-6 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Create Your Tenant Profile</h1>
          </div>
          <p className="text-gray-600">
            Complete your profile to start discovering verified landlords
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-medium text-gray-700">Step {step} of {totalSteps}</span>
              <span className="text-gray-600">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="mt-4 grid grid-cols-4 gap-2 text-xs">
              <div className={step >= 1 ? "text-blue-600 font-medium" : "text-gray-400"}>
                Basic Info
              </div>
              <div className={step >= 2 ? "text-blue-600 font-medium" : "text-gray-400"}>
                Rental Preferences
              </div>
              <div className={step >= 3 ? "text-blue-600 font-medium" : "text-gray-400"}>
                Verification
              </div>
              <div className={step >= 4 ? "text-blue-600 font-medium" : "text-gray-400"}>
                Privacy
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step 1: Basic Information */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" placeholder="Alex" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" placeholder="Rivera" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" type="email" placeholder="alex@example.com" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="currentCity">Current Location *</Label>
                <Select defaultValue="">
                  <SelectTrigger id="currentCity">
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="toronto">Toronto, ON</SelectItem>
                    <SelectItem value="vancouver">Vancouver, BC</SelectItem>
                    <SelectItem value="montreal">Montreal, QC</SelectItem>
                    <SelectItem value="ottawa">Ottawa, ON</SelectItem>
                    <SelectItem value="calgary">Calgary, AB</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Create Password *</Label>
                <Input id="password" type="password" placeholder="Min. 8 characters" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password *</Label>
                <Input id="confirmPassword" type="password" placeholder="Re-enter password" required />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Rental Preferences */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Rental Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="targetCity">Where are you looking to rent? *</Label>
                <Select defaultValue="">
                  <SelectTrigger id="targetCity">
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="toronto">Toronto, ON</SelectItem>
                    <SelectItem value="vancouver">Vancouver, BC</SelectItem>
                    <SelectItem value="montreal">Montreal, QC</SelectItem>
                    <SelectItem value="ottawa">Ottawa, ON</SelectItem>
                    <SelectItem value="calgary">Calgary, AB</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="neighborhoods">Preferred Neighborhoods (Optional)</Label>
                <Input id="neighborhoods" placeholder="e.g., Downtown, The Annex, Liberty Village" />
                <p className="text-xs text-gray-500">Separate multiple neighborhoods with commas</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="budgetMin">Minimum Budget (Monthly) *</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                    <Input id="budgetMin" type="number" className="pl-7" placeholder="1500" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budgetMax">Maximum Budget (Monthly) *</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                    <Input id="budgetMax" type="number" className="pl-7" placeholder="2500" required />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bedrooms">Desired Bedrooms *</Label>
                <Select defaultValue="">
                  <SelectTrigger id="bedrooms">
                    <SelectValue placeholder="Select bedrooms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="studio">Studio</SelectItem>
                    <SelectItem value="1">1 Bedroom</SelectItem>
                    <SelectItem value="2">2 Bedrooms</SelectItem>
                    <SelectItem value="3">3 Bedrooms</SelectItem>
                    <SelectItem value="4">4+ Bedrooms</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="moveInDate">Target Move-in Date *</Label>
                <Input id="moveInDate" type="date" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="leaseDuration">Preferred Lease Duration *</Label>
                <Select defaultValue="">
                  <SelectTrigger id="leaseDuration">
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12">12 months</SelectItem>
                    <SelectItem value="6">6 months</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalNotes">Additional Requirements (Optional)</Label>
                <Textarea
                  id="additionalNotes"
                  placeholder="Pet-friendly, parking included, accessibility needs, etc."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Verification Setup */}
        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Verification & Rental History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-3">
                  <CheckCircle className="size-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Why Verification Matters</p>
                    <p className="text-sm text-gray-700">
                      Verified profiles get 10x more visibility and build trust with landlords. All verification data is encrypted and secure.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Identity Verification *</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <div className="space-y-2">
                    <div className="size-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="size-6 text-gray-400" />
                    </div>
                    <p className="font-medium text-gray-900">Upload Government ID</p>
                    <p className="text-sm text-gray-600">Driver's license, passport, or provincial ID</p>
                    <Button variant="outline" size="sm">Choose File</Button>
                  </div>
                </div>
                <p className="text-xs text-gray-500">Your ID will be verified within 24 hours. We use bank-level encryption.</p>
              </div>

              <div className="space-y-4">
                <Label>Connect Previous Rental History (Optional)</Label>
                <p className="text-sm text-gray-600">
                  Connect your rental history to boost your Trust Score. You can add this later.
                </p>

                <div className="space-y-2">
                  <Label htmlFor="prevAddress">Previous Address</Label>
                  <Input id="prevAddress" placeholder="123 Main St, Toronto, ON" />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="prevStart">Move-in Date</Label>
                    <Input id="prevStart" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="prevEnd">Move-out Date</Label>
                    <Input id="prevEnd" type="date" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prevLandlord">Previous Landlord Name</Label>
                  <Input id="prevLandlord" placeholder="Landlord name or property management company" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prevLandlordEmail">Previous Landlord Email</Label>
                  <Input id="prevLandlordEmail" type="email" placeholder="We'll send a verification request" />
                </div>

                <Button variant="outline" size="sm">+ Add Another Property</Button>
              </div>

              <div className="space-y-2">
                <Label>Employment Verification (Optional)</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <div className="space-y-2">
                    <div className="size-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="size-6 text-gray-400" />
                    </div>
                    <p className="font-medium text-gray-900">Upload Employment Letter or Pay Stub</p>
                    <p className="text-sm text-gray-600">Helps improve your profile strength</p>
                    <Button variant="outline" size="sm">Choose File</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Privacy Settings */}
        {step === 4 && (
          <Card>
            <CardHeader>
              <CardTitle>Privacy & Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-start gap-3">
                  <CheckCircle className="size-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">You're Almost Done!</p>
                    <p className="text-sm text-gray-700">
                      Set your privacy preferences and complete your profile to start connecting with verified landlords.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-semibold">Profile Visibility</Label>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Show me in landlord searches</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Make your profile visible to verified landlords actively looking for tenants
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Allow direct messages</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Let landlords contact you directly about available properties
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Show "Actively Looking" badge</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Display that you're actively searching to increase visibility
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <Label className="text-base font-semibold">Email Notifications</Label>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">New match alerts</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Get notified when landlords match your preferences
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Messages from landlords</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Receive emails when landlords message you
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Weekly digest</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Summary of new listings and activity
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-start gap-2">
                  <input type="checkbox" required className="rounded mt-1" />
                  <Label className="text-sm text-gray-700">
                    I agree to the <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and{" "}
                    <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>. I understand that RentTrust uses verified data to build trust while complying with Canadian housing and human rights laws.
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-3 mt-6">
          {step > 1 && (
            <Button variant="outline" onClick={handleBack} className="gap-2">
              <ArrowLeft className="size-4" />
              Previous
            </Button>
          )}
          <Button onClick={handleNext} className="flex-1 gap-2">
            {step === totalSteps ? "Complete Profile" : "Next Step"}
            {step < totalSteps && <ArrowRight className="size-4" />}
          </Button>
        </div>

        {step < totalSteps && (
          <p className="text-center text-sm text-gray-600 mt-4">
            You can skip verification and complete it later
          </p>
        )}
      </div>
    </div>
  );
}
