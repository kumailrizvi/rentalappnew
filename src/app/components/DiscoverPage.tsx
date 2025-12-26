import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Search,
  MapPin,
  DollarSign,
  Calendar,
  CheckCircle,
  SlidersHorizontal,
  Star,
  Home,
  Users
} from "lucide-react";
import { Progress } from "./ui/progress";
import { ExpressInterestModal } from "./ExpressInterestModal";

interface DiscoverPageProps {
  userType: "tenant" | "landlord";
  onViewProfile: () => void;
}

export function DiscoverPage({ userType, onViewProfile }: DiscoverPageProps) {
  const [budgetRange, setBudgetRange] = useState([1500, 2500]);
  const [showFilters, setShowFilters] = useState(true);
  const [interestModal, setInterestModal] = useState<{ isOpen: boolean; landlordName: string; propertyAddress: string; propertyPrice: number }>({
    isOpen: false,
    landlordName: "",
    propertyAddress: "",
    propertyPrice: 0
  });

  const landlordResults = [
    {
      id: 1,
      name: "Sarah Chen",
      image: "SC",
      properties: 3,
      location: "Toronto, ON",
      neighborhood: "Downtown",
      availableUnit: "123 Queen St W, Unit 405",
      bedrooms: 2,
      price: 2100,
      matchScore: 94,
      maintenanceScore: 95,
      responseTime: "< 2 hours",
      verified: true
    },
    {
      id: 2,
      name: "Priya Patel",
      image: "PP",
      properties: 2,
      location: "Toronto, ON",
      neighborhood: "The Annex",
      availableUnit: "456 Bloor St E, Unit 202",
      bedrooms: 1,
      price: 1950,
      matchScore: 91,
      maintenanceScore: 98,
      responseTime: "< 1 hour",
      verified: true
    },
    {
      id: 3,
      name: "Michael Thompson",
      image: "MT",
      properties: 8,
      location: "Vancouver, BC",
      neighborhood: "West End",
      availableUnit: "789 Davie St, Unit 12",
      bedrooms: 2,
      price: 2400,
      matchScore: 87,
      maintenanceScore: 88,
      responseTime: "< 4 hours",
      verified: true
    }
  ];

  const tenantResults = [
    {
      id: 1,
      name: "Alex Rivera",
      image: "AR",
      currentLocation: "Toronto, ON",
      moveInDate: "May 1, 2025",
      budget: "$1,800-2,200",
      paymentConsistency: 100,
      matchScore: 96,
      leaseCompletions: 3,
      verified: true
    },
    {
      id: 2,
      name: "Sofia Martinez",
      image: "SM",
      currentLocation: "Toronto, ON",
      moveInDate: "May 15, 2025",
      budget: "$2,200-2,600",
      paymentConsistency: 100,
      matchScore: 98,
      leaseCompletions: 5,
      verified: true
    },
    {
      id: 3,
      name: "Jordan Kim",
      image: "JK",
      currentLocation: "Vancouver, BC",
      moveInDate: "June 15, 2025",
      budget: "$2,000-2,500",
      paymentConsistency: 98,
      matchScore: 93,
      leaseCompletions: 2,
      verified: true
    },
    {
      id: 4,
      name: "Emma Thompson",
      image: "ET",
      currentLocation: "Toronto, ON",
      moveInDate: "April 1, 2025",
      budget: "$1,600-2,000",
      paymentConsistency: 95,
      matchScore: 89,
      leaseCompletions: 4,
      verified: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {userType === "tenant" ? "Discover Landlords & Properties" : "Discover Quality Tenants"}
          </h1>
          <p className="text-gray-600">
            {userType === "tenant" 
              ? "Find verified landlords with available properties that match your criteria"
              : "Find verified tenants actively looking for a place to rent"}
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <SlidersHorizontal className="size-5" />
                    Filters
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setShowFilters(!showFilters)}>
                    {showFilters ? "Hide" : "Show"}
                  </Button>
                </div>
              </CardHeader>
              {showFilters && (
                <CardContent className="space-y-6">
                  {/* Location Filter */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <MapPin className="size-4" />
                      Location
                    </Label>
                    <Select defaultValue="toronto">
                      <SelectTrigger>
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

                  {userType === "tenant" && (
                    <>
                      {/* Budget Filter */}
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <DollarSign className="size-4" />
                          Monthly Budget
                        </Label>
                        <div className="px-2">
                          <Slider
                            value={budgetRange}
                            onValueChange={setBudgetRange}
                            min={500}
                            max={5000}
                            step={100}
                            className="mb-2"
                          />
                          <div className="flex justify-between text-sm text-gray-600">
                            <span>${budgetRange[0]}</span>
                            <span>${budgetRange[1]}</span>
                          </div>
                        </div>
                      </div>

                      {/* Bedrooms Filter */}
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <Home className="size-4" />
                          Bedrooms
                        </Label>
                        <Select defaultValue="any">
                          <SelectTrigger>
                            <SelectValue placeholder="Any" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="any">Any</SelectItem>
                            <SelectItem value="studio">Studio</SelectItem>
                            <SelectItem value="1">1 Bedroom</SelectItem>
                            <SelectItem value="2">2 Bedrooms</SelectItem>
                            <SelectItem value="3">3+ Bedrooms</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}

                  {userType === "landlord" && (
                    <>
                      {/* Budget Filter for Landlord */}
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <DollarSign className="size-4" />
                          Tenant Budget Range
                        </Label>
                        <div className="px-2">
                          <Slider
                            value={budgetRange}
                            onValueChange={setBudgetRange}
                            min={500}
                            max={5000}
                            step={100}
                            className="mb-2"
                          />
                          <div className="flex justify-between text-sm text-gray-600">
                            <span>${budgetRange[0]}</span>
                            <span>${budgetRange[1]}</span>
                          </div>
                        </div>
                      </div>

                      {/* Move-in Date */}
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <Calendar className="size-4" />
                          Move-in Timeframe
                        </Label>
                        <Select defaultValue="any">
                          <SelectTrigger>
                            <SelectValue placeholder="Any" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="any">Any Time</SelectItem>
                            <SelectItem value="immediate">Immediate</SelectItem>
                            <SelectItem value="1month">Within 1 Month</SelectItem>
                            <SelectItem value="3months">Within 3 Months</SelectItem>
                            <SelectItem value="flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}

                  {/* Match Score Filter */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Star className="size-4" />
                      Minimum Match Score
                    </Label>
                    <Select defaultValue="80">
                      <SelectTrigger>
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any Score</SelectItem>
                        <SelectItem value="90">90% or higher</SelectItem>
                        <SelectItem value="80">80% or higher</SelectItem>
                        <SelectItem value="70">70% or higher</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Verified Only */}
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="size-4 text-green-600" />
                      <span className="text-sm font-medium">Verified Only</span>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>

                  <Button className="w-full">Apply Filters</Button>
                  <Button variant="outline" className="w-full">Reset All</Button>
                </CardContent>
              )}
            </Card>
          </div>

          {/* Results Grid */}
          <div className="lg:col-span-3">
            {/* Search Bar */}
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                  <Input
                    placeholder={userType === "tenant" ? "Search by neighborhood, address..." : "Search tenants..."}
                    className="pl-10 text-lg py-6"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Results Count */}
            <div className="mb-4 flex items-center justify-between">
              <p className="text-gray-600">
                Found <span className="font-semibold text-gray-900">{userType === "tenant" ? landlordResults.length : tenantResults.length}</span> {userType === "tenant" ? "verified landlords" : "quality tenants"}
              </p>
              <Select defaultValue="match">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="match">Best Match</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                  {userType === "tenant" && <SelectItem value="price-low">Price: Low to High</SelectItem>}
                  {userType === "tenant" && <SelectItem value="price-high">Price: High to Low</SelectItem>}
                  <SelectItem value="score">Highest Score</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Results Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {userType === "tenant" ? (
                // Landlord/Property Cards
                landlordResults.map((landlord) => (
                  <Card key={landlord.id} className="hover:shadow-lg transition-all cursor-pointer border-2 hover:border-blue-400">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="size-16 rounded-full bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                          {landlord.image}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-lg text-gray-900">{landlord.name}</h3>
                            {landlord.verified && (
                              <CheckCircle className="size-4 text-green-600" />
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                            <MapPin className="size-3" />
                            {landlord.location}
                          </div>
                          <div className="flex items-center gap-2">
                            <Star className="size-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-semibold text-gray-900">{landlord.matchScore}%</span>
                            <span className="text-sm text-gray-600">Match</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 rounded-lg mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Home className="size-4 text-blue-600" />
                          <p className="font-semibold text-gray-900">Available Property</p>
                        </div>
                        <p className="text-sm text-gray-700 mb-1">{landlord.availableUnit}</p>
                        <p className="text-sm text-gray-600 mb-2">{landlord.neighborhood}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{landlord.bedrooms} bed</span>
                          <span className="text-lg font-bold text-blue-600">${landlord.price}/mo</span>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Maintenance Score</span>
                          <span className="font-semibold text-green-600">{landlord.maintenanceScore}%</span>
                        </div>
                        <Progress value={landlord.maintenanceScore} className="h-1.5" />
                        
                        <div className="flex items-center justify-between text-sm mt-2">
                          <span className="text-gray-600">Response Time</span>
                          <Badge variant="outline" className="bg-blue-50">{landlord.responseTime}</Badge>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button className="flex-1" onClick={onViewProfile}>View Profile</Button>
                        <Button variant="outline" className="flex-1" onClick={() => setInterestModal({ isOpen: true, landlordName: landlord.name, propertyAddress: landlord.availableUnit, propertyPrice: landlord.price })}>Contact</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                // Tenant Cards
                tenantResults.map((tenant) => (
                  <Card key={tenant.id} className="hover:shadow-lg transition-all cursor-pointer border-2 hover:border-purple-400">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="size-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                          {tenant.image}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-lg text-gray-900">{tenant.name}</h3>
                            {tenant.verified && (
                              <CheckCircle className="size-4 text-green-600" />
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                            <MapPin className="size-3" />
                            {tenant.currentLocation}
                          </div>
                          <div className="flex items-center gap-2">
                            <Star className="size-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-semibold text-gray-900">{tenant.matchScore}%</span>
                            <span className="text-sm text-gray-600">Match</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 rounded-lg mb-4">
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-gray-600 mb-1">Budget</p>
                            <p className="font-semibold text-gray-900">{tenant.budget}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 mb-1">Move-in</p>
                            <p className="font-semibold text-gray-900">{tenant.moveInDate}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Payment Consistency</span>
                          <span className="font-semibold text-green-600">{tenant.paymentConsistency}%</span>
                        </div>
                        <Progress value={tenant.paymentConsistency} className="h-1.5" />
                        
                        <div className="flex items-center justify-between text-sm mt-3">
                          <span className="text-gray-600">Completed Leases</span>
                          <Badge className="bg-blue-600">{tenant.leaseCompletions} Leases</Badge>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button className="flex-1 bg-purple-600 hover:bg-purple-700" onClick={onViewProfile}>
                          View Profile
                        </Button>
                        <Button variant="outline" className="flex-1">Contact</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      <ExpressInterestModal
        isOpen={interestModal.isOpen}
        onClose={() => setInterestModal({ isOpen: false, landlordName: "", propertyAddress: "", propertyPrice: 0 })}
        landlordName={interestModal.landlordName}
        propertyAddress={interestModal.propertyAddress}
        propertyPrice={interestModal.propertyPrice}
      />
    </div>
  );
}