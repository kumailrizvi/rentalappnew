import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { MapPin, Home } from "lucide-react";
import { Badge } from "./ui/badge";

interface Property {
  id: number;
  landlordName: string;
  address: string;
  neighborhood: string;
  x: number; // percentage position
  y: number; // percentage position
  price: string;
  bedrooms: number;
  matchScore: number;
  available: boolean;
}

const properties: Property[] = [
  {
    id: 1,
    landlordName: "Sarah Chen",
    address: "123 Queen St W",
    neighborhood: "Downtown",
    x: 45,
    y: 52,
    price: "$2,100",
    bedrooms: 2,
    matchScore: 94,
    available: true
  },
  {
    id: 2,
    landlordName: "Priya Patel",
    address: "456 Bloor St E",
    neighborhood: "The Annex",
    x: 42,
    y: 48,
    price: "$1,950",
    bedrooms: 1,
    matchScore: 91,
    available: true
  },
  {
    id: 3,
    landlordName: "Michael Thompson",
    address: "789 Davie St",
    neighborhood: "West End",
    x: 35,
    y: 55,
    price: "$2,400",
    bedrooms: 2,
    matchScore: 87,
    available: false
  },
  {
    id: 4,
    landlordName: "Michael Thompson",
    address: "321 Robson St",
    neighborhood: "Downtown Vancouver",
    x: 38,
    y: 45,
    price: "$2,600",
    bedrooms: 3,
    matchScore: 87,
    available: true
  }
];

export function PropertyMap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="size-5 text-blue-600" />
          Available Properties Near You
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Visualization */}
          <div className="lg:col-span-2">
            <div className="relative w-full h-[500px] bg-gradient-to-br from-blue-50 to-green-50 rounded-lg border-2 border-gray-200 overflow-hidden">
              {/* Grid overlay for map effect */}
              <div className="absolute inset-0 opacity-10">
                <div className="grid grid-cols-10 grid-rows-10 h-full w-full">
                  {[...Array(100)].map((_, i) => (
                    <div key={i} className="border border-gray-400"></div>
                  ))}
                </div>
              </div>

              {/* City labels */}
              <div className="absolute top-4 left-4 bg-white/90 px-3 py-2 rounded-lg shadow-sm">
                <p className="text-sm font-semibold text-gray-900">Toronto & Vancouver</p>
                <p className="text-xs text-gray-600">Ontario & British Columbia</p>
              </div>

              {/* Neighborhood areas */}
              <div className="absolute top-[45%] left-[40%] bg-blue-200/30 rounded-full w-32 h-32 blur-xl"></div>
              <div className="absolute top-[50%] left-[32%] bg-green-200/30 rounded-full w-40 h-40 blur-xl"></div>

              {/* Property Markers */}
              {properties.map((property) => (
                <div
                  key={property.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  style={{ left: `${property.x}%`, top: `${property.y}%` }}
                >
                  {/* Marker Pin */}
                  <div className="relative">
                    <div className={`${
                      property.available ? 'bg-blue-600' : 'bg-gray-400'
                    } rounded-full p-2 shadow-lg group-hover:scale-110 transition-transform border-2 border-white`}>
                      <Home className="size-4 text-white" />
                    </div>
                    
                    {/* Hover Card */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                      <div className="bg-white rounded-lg shadow-xl p-3 min-w-[200px] border border-gray-200">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-semibold text-sm text-gray-900">{property.address}</p>
                            <p className="text-xs text-gray-600">{property.neighborhood}</p>
                          </div>
                          {property.available && (
                            <Badge className="bg-green-600 text-xs">Open</Badge>
                          )}
                        </div>
                        <div className="text-xs text-gray-700 space-y-1">
                          <p className="font-semibold text-blue-600">{property.price}/mo</p>
                          <p>{property.bedrooms} bed • {property.landlordName}</p>
                          <div className="flex items-center gap-1 text-yellow-600">
                            <span>Match: {property.matchScore}%</span>
                          </div>
                        </div>
                      </div>
                      {/* Arrow */}
                      <div className="w-3 h-3 bg-white border-r border-b border-gray-200 transform rotate-45 mx-auto -mt-1.5"></div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Legend */}
              <div className="absolute bottom-4 right-4 bg-white/90 px-4 py-3 rounded-lg shadow-sm">
                <p className="text-xs font-semibold text-gray-700 mb-2">Legend</p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="size-3 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-600">Available</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="size-3 bg-gray-400 rounded-full"></div>
                    <span className="text-gray-600">Not Available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Properties List */}
          <div className="space-y-3 max-h-[500px] overflow-y-auto">
            <h3 className="font-semibold text-sm text-gray-700 sticky top-0 bg-gray-50 py-2">
              Property Listings ({properties.filter(p => p.available).length} available)
            </h3>
            {properties.map((property) => (
              <Card 
                key={property.id} 
                className={`${property.available ? 'border-blue-200 hover:border-blue-400' : 'opacity-60'} transition-all cursor-pointer`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-start gap-2">
                      <MapPin className={`size-4 mt-0.5 ${property.available ? 'text-blue-600' : 'text-gray-400'}`} />
                      <div>
                        <p className="font-semibold text-sm">{property.address}</p>
                        <p className="text-xs text-gray-600">{property.neighborhood}</p>
                      </div>
                    </div>
                    {property.available && (
                      <Badge className="bg-green-600 text-xs">Open</Badge>
                    )}
                  </div>
                  
                  <div className="ml-6 space-y-1">
                    <p className="font-semibold text-blue-600">{property.price}/month</p>
                    <p className="text-xs text-gray-600">{property.bedrooms} bedroom{property.bedrooms > 1 ? 's' : ''}</p>
                    <p className="text-xs text-gray-600">Landlord: {property.landlordName}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-yellow-500" 
                          style={{ width: `${property.matchScore}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-700">{property.matchScore}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
