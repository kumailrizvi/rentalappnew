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
import { CheckCircle, ArrowRight, ArrowLeft, Home, Building } from "lucide-react";

interface LandlordSignupProps {
  onComplete?: () => void;
  onBack?: () => void;
}

export function LandlordSignup({ onComplete, onBack }: LandlordSignupProps) {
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Button variant="ghost" onClick={onBack} className="mb-4 gap-2">
            <ArrowLeft className="size-4" />
            Back to Home
          </Button>
          <div className="flex items-center gap-2 mb-2">
            <Building className="size-6 text-green-600" />
            <h1 className="text-3xl font-bold text-gray-900">Create Your Landlord Profile</h1>
          </div>
          <p className="text-gray-600">
            Complete your profile to start discovering quality tenants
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
              <div className={step >= 1 ? "text-green-600 font-medium" : "text-gray-400"}>
                Basic Info
              </div>
              <div className={step >= 2 ? "text-green-600 font-medium" : "text-gray-400"}>
                Business Details
              </div>
              <div className={step >= 3 ? "text-green-600 font-medium" : "text-gray-400"}>
                Verification
              </div>
              <div className={step >= 4 ? "text-green-600 font-medium" : "text-gray-400"}>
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
                  <Input id="firstName" placeholder="Sarah" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" placeholder="Chen" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" type="email" placeholder="sarah@example.com" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="accountType">Account Type *</Label>
                <Select defaultValue="">
                  <SelectTrigger id="accountType">
                    <SelectValue placeholder="Select account type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="individual">Individual Landlord</SelectItem>
                    <SelectItem value="property-manager">Property Manager</SelectItem>
                    <SelectItem value="company">Property Management Company</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-500">
                  Select "Individual" if you personally own and manage properties
                </p>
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

        {/* Step 2: Business Details */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Business & Property Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="businessName">Business/Operating Name *</Label>
                <Input id="businessName" placeholder="e.g., Sarah Chen Properties" required />
                <p className="text-xs text-gray-500">
                  This will be displayed to tenants. Use your name for individual landlords.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="operatingCity">Primary Operating Location *</Label>
                <Select defaultValue="">
                  <SelectTrigger id="operatingCity">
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
                <Label htmlFor="experience">Years of Experience *</Label>
                <Select defaultValue="">
                  <SelectTrigger id="experience">
                    <SelectValue placeholder="Select experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New Landlord (Less than 1 year)</SelectItem>
                    <SelectItem value="1-3">1-3 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5-10">5-10 years</SelectItem>
                    <SelectItem value="10+">10+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="propertyCount">How many properties do you manage? *</Label>
                <Input id="propertyCount" type="number" min="0" placeholder="e.g., 3" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Professional Bio (Optional)</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell tenants about your approach to property management, maintenance philosophy, communication style, etc."
                  rows={4}
                />
                <p className="text-xs text-gray-500">
                  A good bio helps quality tenants understand your management style
                </p>
              </div>

              <div className="space-y-2">
                <Label>Property Management Style *</Label>
                <div className="space-y-2">
                  <label className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="style" value="hands-on" className="mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Hands-on Manager</p>
                      <p className="text-sm text-gray-600">I personally handle most maintenance and tenant communication</p>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="style" value="professional" className="mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Professional Management</p>
                      <p className="text-sm text-gray-600">I use contractors and maintain professional systems</p>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="style" value="company" className="mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Company/Team</p>
                      <p className="text-sm text-gray-600">I have a team or company managing properties</p>
                    </div>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Verification */}
        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Verification & Credentials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-start gap-3">
                  <CheckCircle className="size-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Why Verification Matters</p>
                    <p className="text-sm text-gray-700">
                      Verified landlord profiles receive 12x more tenant interest. All verification is secure and builds tenant trust.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Identity Verification *</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors cursor-pointer">
                  <div className="space-y-2">
                    <div className="size-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="size-6 text-gray-400" />
                    </div>
                    <p className="font-medium text-gray-900">Upload Government ID</p>
                    <p className="text-sm text-gray-600">Driver's license, passport, or provincial ID</p>
                    <Button variant="outline" size="sm">Choose File</Button>
                  </div>
                </div>
                <p className="text-xs text-gray-500">Verified within 24 hours using bank-level encryption</p>
              </div>

              <div className="space-y-2">
                <Label>Property Ownership Verification *</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors cursor-pointer">
                  <div className="space-y-2">
                    <div className="size-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                      <Building className="size-6 text-gray-400" />
                    </div>
                    <p className="font-medium text-gray-900">Upload Proof of Ownership</p>
                    <p className="text-sm text-gray-600">Property deed, tax bill, or mortgage statement</p>
                    <Button variant="outline" size="sm">Choose File</Button>
                  </div>
                </div>
                <p className="text-xs text-gray-500">Required to list properties. We verify ownership records.</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessNumber">Business Number (Optional)</Label>
                <Input id="businessNumber" placeholder="123456789RC0001" />
                <p className="text-xs text-gray-500">
                  CRA Business Number for property management companies
                </p>
              </div>

              <div className="space-y-2">
                <Label>Landlord Insurance (Optional but Recommended)</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors cursor-pointer">
                  <div className="space-y-2">
                    <div className="size-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="size-6 text-gray-400" />
                    </div>
                    <p className="font-medium text-gray-900">Upload Insurance Certificate</p>
                    <p className="text-sm text-gray-600">Boosts tenant confidence and profile strength</p>
                    <Button variant="outline" size="sm">Choose File</Button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Professional Licenses (If Applicable)</Label>
                <Input placeholder="License number or certification" />
                <p className="text-xs text-gray-500">
                  Property management licenses, real estate licenses, etc.
                </p>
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
                      Set your privacy preferences to control how tenants can find and contact you.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-semibold">Profile Visibility</Label>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Show me in tenant searches</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Make your profile visible to verified tenants looking for properties
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Allow direct messages</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Let verified tenants contact you about your properties
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Display available properties</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Show your active listings in tenant searches
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Show "Accepting Applications" badge</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Increase visibility when you have available units
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <Label className="text-base font-semibold">Email Notifications</Label>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Tenant interest notifications</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Get notified when tenants express interest in your properties
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">New tenant matches</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Alert when high-quality tenants match your criteria
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>

                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Weekly activity digest</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Summary of profile views and tenant activity
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded mt-1" />
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-start gap-2">
                  <input type="checkbox" required className="rounded mt-1" />
                  <Label className="text-sm text-gray-700">
                    I agree to the <a href="#" className="text-green-600 hover:underline">Terms of Service</a> and{" "}
                    <a href="#" className="text-green-600 hover:underline">Privacy Policy</a>. I confirm that I will comply with all applicable Canadian housing laws and human rights legislation, including the prohibition of discriminatory tenant screening practices.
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
          <Button onClick={handleNext} className="flex-1 gap-2 bg-green-600 hover:bg-green-700">
            {step === totalSteps ? "Complete Profile" : "Next Step"}
            {step < totalSteps && <ArrowRight className="size-4" />}
          </Button>
        </div>

        {step < totalSteps && (
          <p className="text-center text-sm text-gray-600 mt-4">
            You can complete verification later, but it's required to list properties
          </p>
        )}
      </div>
    </div>
  );
}
