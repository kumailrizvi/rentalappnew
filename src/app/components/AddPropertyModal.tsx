import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { X, Home, Upload, CheckCircle, Plus } from "lucide-react";

interface AddPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddPropertyModal({ isOpen, onClose }: AddPropertyModalProps) {
  const [step, setStep] = useState<"form" | "success">("form");

  if (!isOpen) return null;

  const handleSubmit = () => {
    setStep("success");
    setTimeout(() => {
      onClose();
      setStep("form");
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {step === "form" ? (
          <>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="size-5 text-green-600" />
                    Add New Property Listing
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    List your available property to connect with quality tenants
                  </p>
                </div>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="size-5" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 pt-6">
              {/* Property Address */}
              <div className="space-y-4">
                <Label className="text-base font-semibold flex items-center gap-2">
                  <Home className="size-4" />
                  Property Address
                </Label>
                
                <div className="space-y-2">
                  <Label htmlFor="street">Street Address *</Label>
                  <Input id="street" placeholder="123 Queen St W" required />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit/Suite (Optional)</Label>
                    <Input id="unit" placeholder="Unit 405" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Select defaultValue="">
                      <SelectTrigger id="city">
                        <SelectValue placeholder="Select city" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="toronto">Toronto</SelectItem>
                        <SelectItem value="vancouver">Vancouver</SelectItem>
                        <SelectItem value="montreal">Montreal</SelectItem>
                        <SelectItem value="ottawa">Ottawa</SelectItem>
                        <SelectItem value="calgary">Calgary</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="province">Province *</Label>
                    <Select defaultValue="">
                      <SelectTrigger id="province">
                        <SelectValue placeholder="Province" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ON">Ontario</SelectItem>
                        <SelectItem value="BC">British Columbia</SelectItem>
                        <SelectItem value="QC">Quebec</SelectItem>
                        <SelectItem value="AB">Alberta</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="postalCode">Postal Code *</Label>
                    <Input id="postalCode" placeholder="M5V 2Z5" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="neighborhood">Neighborhood *</Label>
                    <Input id="neighborhood" placeholder="e.g., Downtown, The Annex" required />
                  </div>
                </div>
              </div>

              {/* Property Details */}
              <div className="space-y-4 pt-4 border-t">
                <Label className="text-base font-semibold">Property Details</Label>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bedrooms">Bedrooms *</Label>
                    <Select defaultValue="">
                      <SelectTrigger id="bedrooms">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Studio</SelectItem>
                        <SelectItem value="1">1 Bedroom</SelectItem>
                        <SelectItem value="2">2 Bedrooms</SelectItem>
                        <SelectItem value="3">3 Bedrooms</SelectItem>
                        <SelectItem value="4">4+ Bedrooms</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bathrooms">Bathrooms *</Label>
                    <Select defaultValue="">
                      <SelectTrigger id="bathrooms">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Bathroom</SelectItem>
                        <SelectItem value="1.5">1.5 Bathrooms</SelectItem>
                        <SelectItem value="2">2 Bathrooms</SelectItem>
                        <SelectItem value="2.5">2.5 Bathrooms</SelectItem>
                        <SelectItem value="3">3+ Bathrooms</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sqft">Square Feet (Optional)</Label>
                    <Input id="sqft" type="number" placeholder="850" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="propertyType">Property Type *</Label>
                  <Select defaultValue="">
                    <SelectTrigger id="propertyType">
                      <SelectValue placeholder="Select property type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="condo">Condo</SelectItem>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="townhouse">Townhouse</SelectItem>
                      <SelectItem value="basement">Basement Suite</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Rent & Availability */}
              <div className="space-y-4 pt-4 border-t">
                <Label className="text-base font-semibold">Rent & Availability</Label>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rent">Monthly Rent *</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                      <Input id="rent" type="number" className="pl-7" placeholder="2100" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="availableDate">Available From *</Label>
                    <Input id="availableDate" type="date" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="utilities">What's Included? *</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Heat</span>
                    </label>
                    <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Water</span>
                    </label>
                    <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Electricity</span>
                    </label>
                    <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Internet</span>
                    </label>
                    <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Parking</span>
                    </label>
                    <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Laundry</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Property Description */}
              <div className="space-y-2 pt-4 border-t">
                <Label htmlFor="description">Property Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the property, its features, nearby amenities, transportation access, etc."
                  rows={5}
                  required
                />
                <p className="text-xs text-gray-500">
                  A detailed description helps quality tenants understand if the property fits their needs
                </p>
              </div>

              {/* Amenities & Features */}
              <div className="space-y-4 pt-4 border-t">
                <Label className="text-base font-semibold">Amenities & Features</Label>
                <div className="grid md:grid-cols-3 gap-3">
                  <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Pet-Friendly</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Gym</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Balcony</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Dishwasher</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">A/C</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Storage</span>
                  </label>
                </div>
              </div>

              {/* Photos */}
              <div className="space-y-2 pt-4 border-t">
                <Label>Property Photos *</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-400 transition-colors cursor-pointer">
                  <div className="space-y-3">
                    <div className="size-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                      <Upload className="size-8 text-gray-400" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Upload Property Photos</p>
                      <p className="text-sm text-gray-600 mt-1">Drag and drop or click to browse</p>
                    </div>
                    <Button variant="outline" size="sm">Choose Files</Button>
                  </div>
                </div>
                <p className="text-xs text-gray-500">
                  Recommended: 5-10 high-quality photos. Listings with photos get 85% more interest.
                </p>
              </div>

              {/* Lease Terms */}
              <div className="space-y-4 pt-4 border-t">
                <Label className="text-base font-semibold">Lease Terms</Label>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="leaseDuration">Minimum Lease Duration *</Label>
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
                    <Label htmlFor="deposit">Security Deposit *</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                      <Input id="deposit" type="number" className="pl-7" placeholder="2100" required />
                    </div>
                    <p className="text-xs text-gray-500">
                      Ontario max: Last month's rent (equal to monthly rent)
                    </p>
                  </div>
                </div>
              </div>

              {/* Compliance Notice */}
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm font-semibold text-gray-900 mb-2">
                  ⚠️ Legal Compliance Reminder
                </p>
                <p className="text-xs text-gray-700">
                  By listing this property, you confirm that it complies with all applicable housing regulations, safety standards, and human rights laws. Discriminatory screening practices are prohibited. All tenant selection must be based on verified rental behavior, not protected characteristics.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <Button variant="outline" onClick={onClose} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleSubmit} className="flex-1 gap-2 bg-green-600 hover:bg-green-700">
                  <CheckCircle className="size-4" />
                  Publish Listing
                </Button>
              </div>
            </CardContent>
          </>
        ) : (
          // Success State
          <CardContent className="py-12">
            <div className="text-center space-y-4">
              <div className="size-20 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="size-10 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Property Listed Successfully!</h3>
                <p className="text-gray-600">
                  Your property is now visible to quality verified tenants
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200 max-w-md mx-auto">
                <p className="text-sm text-gray-700">
                  <strong>What's next?</strong>
                </p>
                <ul className="text-sm text-gray-600 mt-2 space-y-1 text-left">
                  <li>• Your listing is now live and searchable</li>
                  <li>• You'll receive notifications when tenants express interest</li>
                  <li>• Estimated first contact: 24-72 hours</li>
                </ul>
              </div>
              <Button onClick={onClose} className="bg-green-600 hover:bg-green-700">
                View My Listings
              </Button>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
