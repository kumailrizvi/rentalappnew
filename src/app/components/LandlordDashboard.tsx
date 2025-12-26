import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Input } from "./ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Star, TrendingUp, Users, Home, MessageSquare, Plus, CheckCircle, Search, DollarSign, Calendar } from "lucide-react";
import { AddPropertyModal } from "./AddPropertyModal";

interface LandlordDashboardProps {
  onViewProfile?: () => void;
}

export function LandlordDashboard({ onViewProfile }: LandlordDashboardProps) {
  const [addPropertyOpen, setAddPropertyOpen] = useState(false);

  const tenants = [
    {
      id: 1,
      name: "Alex Rivera",
      currentLocation: "Toronto, ON",
      moveInDate: "May 1, 2025",
      budget: "$1,800-2,200",
      paymentConsistency: 100,
      communicationScore: 94,
      leaseCompletions: 3,
      verified: true,
      lookingStatus: true,
      matchScore: 96,
      rentHistory: "36 months",
      latePayments: 0
    },
    {
      id: 2,
      name: "Jordan Kim",
      currentLocation: "Vancouver, BC",
      moveInDate: "June 15, 2025",
      budget: "$2,000-2,500",
      paymentConsistency: 98,
      communicationScore: 91,
      leaseCompletions: 2,
      verified: true,
      lookingStatus: true,
      matchScore: 93,
      rentHistory: "24 months",
      latePayments: 1
    },
    {
      id: 3,
      name: "Emma Thompson",
      currentLocation: "Toronto, ON",
      moveInDate: "April 1, 2025",
      budget: "$1,600-2,000",
      paymentConsistency: 95,
      communicationScore: 88,
      leaseCompletions: 4,
      verified: true,
      lookingStatus: true,
      matchScore: 89,
      rentHistory: "48 months",
      latePayments: 2
    },
    {
      id: 4,
      name: "Marcus Johnson",
      currentLocation: "Montreal, QC",
      moveInDate: "July 1, 2025",
      budget: "$1,400-1,800",
      paymentConsistency: 92,
      communicationScore: 96,
      leaseCompletions: 2,
      verified: true,
      lookingStatus: false,
      matchScore: 87,
      rentHistory: "24 months",
      latePayments: 3
    },
    {
      id: 5,
      name: "Sofia Martinez",
      currentLocation: "Toronto, ON",
      moveInDate: "May 15, 2025",
      budget: "$2,200-2,600",
      paymentConsistency: 100,
      communicationScore: 98,
      leaseCompletions: 5,
      verified: true,
      lookingStatus: true,
      matchScore: 98,
      rentHistory: "60 months",
      latePayments: 0
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Your Trust Score</p>
                  <p className="text-2xl font-bold text-gray-900">92</p>
                </div>
                <Star className="size-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Profile Views</p>
                  <p className="text-2xl font-bold text-gray-900">45</p>
                </div>
                <Home className="size-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Quality Matches</p>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                </div>
                <TrendingUp className="size-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Chats</p>
                  <p className="text-2xl font-bold text-gray-900">6</p>
                </div>
                <MessageSquare className="size-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Discover Quality Tenants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                <Input 
                  placeholder="Search by location, move-in date..." 
                  className="pl-10"
                />
              </div>
              <Button variant="outline" className="gap-2">
                <DollarSign className="size-4" />
                Budget Range
              </Button>
              <Button variant="outline" className="gap-2">
                <Calendar className="size-4" />
                Move-in Date
              </Button>
              <Button variant="outline" className="gap-2">
                <Users className="size-4" />
                Looking Status
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tenants Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Verified Tenants Looking for a Place</CardTitle>
              <Badge variant="outline" className="text-sm">
                {tenants.filter(t => t.lookingStatus).length} Actively Looking
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tenant</TableHead>
                  <TableHead>Match Score</TableHead>
                  <TableHead>Budget</TableHead>
                  <TableHead>Move-in Date</TableHead>
                  <TableHead>Payment History</TableHead>
                  <TableHead>Communication</TableHead>
                  <TableHead>Rental History</TableHead>
                  <TableHead>Late Payments</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tenants.map((tenant) => (
                  <TableRow key={tenant.id} className={tenant.lookingStatus ? "bg-green-50" : ""}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-semibold">
                          {tenant.name.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{tenant.name}</span>
                            {tenant.verified && (
                              <CheckCircle className="size-4 text-green-600" />
                            )}
                          </div>
                          <div className="text-xs text-gray-500">{tenant.currentLocation}</div>
                          {tenant.lookingStatus && (
                            <Badge className="bg-green-600 text-xs mt-1">
                              Actively Looking
                            </Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={tenant.matchScore} className="w-16 h-2" />
                        <span className="font-semibold text-blue-600">{tenant.matchScore}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700">
                        {tenant.budget}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-gray-600 text-sm">
                        <Calendar className="size-4" />
                        {tenant.moveInDate}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-green-500" 
                            style={{ width: `${tenant.paymentConsistency}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-green-600">{tenant.paymentConsistency}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-purple-500" 
                            style={{ width: `${tenant.communicationScore}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{tenant.communicationScore}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium text-gray-900">{tenant.rentHistory}</div>
                        <div className="text-gray-500">{tenant.leaseCompletions} leases</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={tenant.latePayments === 0 ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}
                      >
                        {tenant.latePayments === 0 ? "None" : tenant.latePayments}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={onViewProfile}>
                          View Profile
                        </Button>
                        {tenant.lookingStatus && (
                          <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                            Contact
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Add Property Button */}
        <Card>
          <CardHeader>
            <CardTitle>Add a New Property</CardTitle>
          </CardHeader>
          <CardContent>
            <Button size="lg" className="bg-green-600 hover:bg-green-700" onClick={() => setAddPropertyOpen(true)}>
              <Plus className="size-4" />
              Add Property
            </Button>
          </CardContent>
        </Card>

        {/* Add Property Modal */}
        <AddPropertyModal isOpen={addPropertyOpen} onClose={() => setAddPropertyOpen(false)} />

        {/* Your Landlord Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Your Verified Performance Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-4 gap-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Maintenance Response</span>
                    <CheckCircle className="size-5 text-green-600" />
                  </div>
                  <Progress value={95} className="mb-2" />
                  <p className="text-xs text-gray-500">Avg: 4.2 hours</p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Communication</span>
                    <CheckCircle className="size-5 text-green-600" />
                  </div>
                  <Progress value={92} className="mb-2" />
                  <p className="text-xs text-gray-500">Response: 2.1 hours</p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Lease Completions</span>
                    <CheckCircle className="size-5 text-green-600" />
                  </div>
                  <Progress value={100} className="mb-2" />
                  <p className="text-xs text-gray-500">12 of 12 completed</p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Tenant Satisfaction</span>
                    <CheckCircle className="size-5 text-green-600" />
                  </div>
                  <Progress value={88} className="mb-2" />
                  <p className="text-xs text-gray-500">Based on feedback</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}