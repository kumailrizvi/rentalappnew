import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { X, Heart, MessageSquare, Calendar, DollarSign, CheckCircle } from "lucide-react";
import { Badge } from "./ui/badge";

interface ExpressInterestModalProps {
  isOpen: boolean;
  onClose: () => void;
  landlordName: string;
  propertyAddress: string;
  propertyPrice: number;
}

export function ExpressInterestModal({
  isOpen,
  onClose,
  landlordName,
  propertyAddress,
  propertyPrice,
}: ExpressInterestModalProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [selectedMoveIn, setSelectedMoveIn] = useState("");
  const [message, setMessage] = useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    // Simulate submission
    setStep("success");
    setTimeout(() => {
      onClose();
      setStep("form");
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {step === "form" ? (
          <>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="size-5 text-red-500" />
                    Express Interest
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    Send a message to {landlordName} about this property
                  </p>
                </div>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="size-5" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 pt-6">
              {/* Property Summary */}
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="font-semibold text-gray-900 mb-1">{propertyAddress}</p>
                <p className="text-sm text-gray-600">Landlord: {landlordName}</p>
                <p className="text-lg font-bold text-blue-600 mt-2">${propertyPrice}/month</p>
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Quick Actions (Optional)</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  <label className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="mt-1" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Share my full profile</p>
                      <p className="text-xs text-gray-600">Let landlord see all verified data</p>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="mt-1" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Request viewing</p>
                      <p className="text-xs text-gray-600">Ask to schedule a property tour</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Preferred Move-in */}
              <div className="space-y-2">
                <Label htmlFor="movein" className="flex items-center gap-2">
                  <Calendar className="size-4" />
                  Preferred Move-in Date *
                </Label>
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    variant={selectedMoveIn === "immediate" ? "default" : "outline"}
                    onClick={() => setSelectedMoveIn("immediate")}
                    size="sm"
                  >
                    Immediate
                  </Button>
                  <Button
                    variant={selectedMoveIn === "1month" ? "default" : "outline"}
                    onClick={() => setSelectedMoveIn("1month")}
                    size="sm"
                  >
                    1 Month
                  </Button>
                  <Button
                    variant={selectedMoveIn === "flexible" ? "default" : "outline"}
                    onClick={() => setSelectedMoveIn("flexible")}
                    size="sm"
                  >
                    Flexible
                  </Button>
                </div>
              </div>

              {/* Budget Confirmation */}
              <div className="p-3 border rounded-lg bg-green-50 border-green-200">
                <div className="flex items-center gap-2 mb-1">
                  <DollarSign className="size-4 text-green-600" />
                  <p className="font-medium text-sm text-gray-900">Budget Confirmation</p>
                </div>
                <p className="text-xs text-gray-600">
                  Your stated budget range: <span className="font-semibold">$1,800 - $2,200/month</span>
                </p>
                <p className="text-xs text-green-700 mt-1">
                  ✓ This property is within your budget
                </p>
              </div>

              {/* Personal Message */}
              <div className="space-y-2">
                <Label htmlFor="message" className="flex items-center gap-2">
                  <MessageSquare className="size-4" />
                  Personal Message (Optional)
                </Label>
                <Textarea
                  id="message"
                  placeholder="Introduce yourself and explain why you're interested in this property..."
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <p className="text-xs text-gray-500">
                  A personalized message increases response rate by 65%
                </p>
              </div>

              {/* Your Profile Highlights */}
              <div className="p-4 border rounded-lg">
                <p className="font-semibold text-gray-900 mb-3">What the landlord will see:</p>
                <div className="grid md:grid-cols-3 gap-3">
                  <div className="text-center">
                    <div className="size-12 mx-auto mb-2 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="size-6 text-green-600" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">96</p>
                    <p className="text-xs text-gray-600">Trust Score</p>
                  </div>
                  <div className="text-center">
                    <div className="size-12 mx-auto mb-2 bg-blue-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="size-6 text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">100%</p>
                    <p className="text-xs text-gray-600">Payment Rate</p>
                  </div>
                  <div className="text-center">
                    <div className="size-12 mx-auto mb-2 bg-purple-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="size-6 text-purple-600" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">3</p>
                    <p className="text-xs text-gray-600">Leases Completed</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <Badge className="bg-green-600">Verified Profile</Badge>
                  <Badge className="bg-blue-600">Actively Looking</Badge>
                </div>
              </div>

              {/* Privacy Notice */}
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600">
                  <strong>Privacy Note:</strong> The landlord will receive a notification and can view your profile. Your contact information will only be shared if they respond positively.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <Button variant="outline" onClick={onClose} className="flex-1">
                  Cancel
                </Button>
                <Button 
                  onClick={handleSubmit} 
                  className="flex-1 gap-2"
                  disabled={!selectedMoveIn}
                >
                  <Heart className="size-4" />
                  Send Interest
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
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Interest Sent!</h3>
                <p className="text-gray-600">
                  {landlordName} has been notified of your interest in {propertyAddress}
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 max-w-md mx-auto">
                <p className="text-sm text-gray-700">
                  <strong>What's next?</strong>
                </p>
                <ul className="text-sm text-gray-600 mt-2 space-y-1 text-left">
                  <li>• The landlord will review your profile</li>
                  <li>• You'll get a notification when they respond</li>
                  <li>• Average response time: 24-48 hours</li>
                </ul>
              </div>
              <Button onClick={onClose} variant="outline">Close</Button>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
