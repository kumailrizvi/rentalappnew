import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Input } from "./ui/input";
import { Search, MapPin, DollarSign, Calendar, CheckCircle, MessageSquare, Eye, Star } from "lucide-react";
import { Progress } from "./ui/progress";
import { PropertyMap } from "./PropertyMap";

const landlords = [
  {
    id: 1,
    name: "Sarah Chen",
    properties: 3,
    location: "Toronto, ON",
    responseTime: "< 2 hours",
    maintenanceScore: 95,
    communicationScore: 92,
    leaseCompletions: 12,
    verified: true,
    activeListings: 1,
    matchScore: 94
  },
  {
    id: 2,
    name: "Michael Thompson",
    properties: 8,
    location: "Vancouver, BC",
    responseTime: "< 4 hours",
    maintenanceScore: 88,
    communicationScore: 90,
    leaseCompletions: 24,
    verified: true,
    activeListings: 2,
    matchScore: 87
  },
  {
    id: 3,
    name: "Priya Patel",
    properties: 2,
    location: "Toronto, ON",
    responseTime: "< 1 hour",
    maintenanceScore: 98,
    communicationScore: 96,
    leaseCompletions: 6,
    verified: true,
    activeListings: 1,
    matchScore: 91
  },
  {
    id: 4,
    name: "James Wilson",
    properties: 5,
    location: "Montreal, QC",
    responseTime: "< 3 hours",
    maintenanceScore: 85,
    communicationScore: 88,
    leaseCompletions: 15,
    verified: true,
    activeListings: 0,
    matchScore: 82
  }
];

export function TenantDashboard({ onViewProfile }: { onViewProfile?: () => void }) {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Your Match Score</p>
                  <p className="text-2xl font-bold text-gray-900">89</p>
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
                  <p className="text-2xl font-bold text-gray-900">23</p>
                </div>
                <Eye className="size-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">New Matches</p>
                  <p className="text-2xl font-bold text-gray-900">7</p>
                </div>
                <CheckCircle className="size-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Messages</p>
                  <p className="text-2xl font-bold text-gray-900">4</p>
                </div>
                <MessageSquare className="size-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Discover Landlords</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                <Input 
                  placeholder="Search by location, property type..." 
                  className="pl-10"
                />
              </div>
              <Button variant="outline" className="gap-2">
                <MapPin className="size-4" />
                Location
              </Button>
              <Button variant="outline" className="gap-2">
                <DollarSign className="size-4" />
                Budget
              </Button>
              <Button variant="outline" className="gap-2">
                <Calendar className="size-4" />
                Move-in Date
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Landlords Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Verified Landlords Looking for Tenants</CardTitle>
              <Badge variant="outline" className="text-sm">
                {landlords.filter(l => l.activeListings > 0).length} Active
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Landlord</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Properties</TableHead>
                  <TableHead>Match Score</TableHead>
                  <TableHead>Response Time</TableHead>
                  <TableHead>Maintenance</TableHead>
                  <TableHead>Communication</TableHead>
                  <TableHead>History</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {landlords.map((landlord) => (
                  <TableRow key={landlord.id} className={landlord.activeListings > 0 ? "bg-green-50" : ""}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                          {landlord.name.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{landlord.name}</span>
                            {landlord.verified && (
                              <CheckCircle className="size-4 text-green-600" />
                            )}
                          </div>
                          {landlord.activeListings > 0 && (
                            <Badge className="bg-green-600 text-xs mt-1">
                              {landlord.activeListings} Active Listing{landlord.activeListings > 1 ? 's' : ''}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-gray-600">
                        <MapPin className="size-4" />
                        {landlord.location}
                      </div>
                    </TableCell>
                    <TableCell>{landlord.properties} properties</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={landlord.matchScore} className="w-16 h-2" />
                        <span className="font-semibold text-blue-600">{landlord.matchScore}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700">
                        {landlord.responseTime}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-green-500" 
                            style={{ width: `${landlord.maintenanceScore}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{landlord.maintenanceScore}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-purple-500" 
                            style={{ width: `${landlord.communicationScore}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{landlord.communicationScore}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">
                        {landlord.leaseCompletions} leases
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={onViewProfile}>
                          View Profile
                        </Button>
                        {landlord.activeListings > 0 && (
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            Connect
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

        {/* Property Map */}
        <PropertyMap />

        {/* Your Rental History */}
        <Card>
          <CardHeader>
            <CardTitle>Your Verified Rental History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Payment Consistency</span>
                    <CheckCircle className="size-5 text-green-600" />
                  </div>
                  <Progress value={98} className="mb-2" />
                  <p className="text-xs text-gray-500">24 months on-time payments</p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Communication</span>
                    <CheckCircle className="size-5 text-green-600" />
                  </div>
                  <Progress value={92} className="mb-2" />
                  <p className="text-xs text-gray-500">Avg response: 3.2 hours</p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Lease Completion</span>
                    <CheckCircle className="size-5 text-green-600" />
                  </div>
                  <Progress value={100} className="mb-2" />
                  <p className="text-xs text-gray-500">2 of 2 leases completed</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}