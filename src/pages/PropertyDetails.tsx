import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Bed, Bath, Square, ArrowLeft, Phone, Mail } from "lucide-react";

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock property data - in a real app, this would come from an API
  const properties = [
    {
      id: "1",
      title: "Modern Family House",
      location: "Downtown, Mumbai",
      price: "₹2,10,000",
      bedrooms: 3,
      bathrooms: 2,
      area: "1,800 sq ft",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
      type: "rent" as const,
      available: true,
      description: "Beautiful modern family house in the heart of Downtown Mumbai. This spacious property features contemporary design, ample natural light, and modern amenities. Perfect for families looking for comfort and convenience.",
      amenities: ["Parking", "24/7 Security", "Power Backup", "Water Supply", "Elevator"],
      ownerName: "Rajesh Kumar",
      ownerPhone: "+91 98765 43210",
      ownerEmail: "rajesh@example.com"
    },
    {
      id: "2",
      title: "Luxury Apartment",
      location: "Bandra, Mumbai",
      price: "₹2,70,000",
      bedrooms: 2,
      bathrooms: 2,
      area: "1,200 sq ft",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      type: "rent" as const,
      available: true,
      description: "Luxurious apartment in prime Bandra location. Features premium fittings, modular kitchen, and stunning city views. Close to shopping centers, restaurants, and entertainment hubs.",
      amenities: ["Gym", "Swimming Pool", "Clubhouse", "Children's Play Area", "Security"],
      ownerName: "Priya Sharma",
      ownerPhone: "+91 87654 32109",
      ownerEmail: "priya@example.com"
    },
    {
      id: "3",
      title: "Cozy Studio",
      location: "Koramangala, Bangalore",
      price: "₹1,50,000",
      bedrooms: 1,
      bathrooms: 1,
      area: "650 sq ft",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      type: "rent" as const,
      available: true,
      description: "Cozy studio apartment perfect for young professionals. Located in the vibrant Koramangala area with easy access to IT parks, cafes, and metro stations.",
      amenities: ["WiFi", "Furnished", "Power Backup", "Security", "Parking"],
      ownerName: "Amit Patel",
      ownerPhone: "+91 98765 11111",
      ownerEmail: "amit@example.com"
    },
    {
      id: "4",
      title: "Spacious Villa",
      location: "Gurgaon, Delhi NCR",
      price: "₹3,80,00,000",
      bedrooms: 4,
      bathrooms: 3,
      area: "2,500 sq ft",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
      type: "sale" as const,
      available: true,
      description: "Stunning spacious villa in prestigious Gurgaon location. Features expansive living areas, private garden, and premium construction quality. Ideal for luxury living.",
      amenities: ["Garden", "Parking (2 Cars)", "Servant Quarter", "Terrace", "Security"],
      ownerName: "Vikram Singh",
      ownerPhone: "+91 98765 22222",
      ownerEmail: "vikram@example.com"
    },
    {
      id: "5",
      title: "Downtown Loft",
      location: "Andheri, Mumbai",
      price: "₹2,35,000",
      bedrooms: 2,
      bathrooms: 1,
      area: "1,100 sq ft",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      type: "rent" as const,
      available: true,
      description: "Trendy downtown loft with industrial charm. High ceilings, exposed brick walls, and modern amenities. Perfect for creative professionals.",
      amenities: ["WiFi Ready", "Parking", "Security", "Power Backup", "Near Metro"],
      ownerName: "Neha Gupta",
      ownerPhone: "+91 98765 33333",
      ownerEmail: "neha@example.com"
    },
    {
      id: "6",
      title: "Family Townhouse",
      location: "Whitefield, Bangalore",
      price: "₹2,95,000",
      bedrooms: 4,
      bathrooms: 3,
      area: "2,200 sq ft",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      type: "rent" as const,
      available: false,
      description: "Spacious family townhouse in peaceful Whitefield neighborhood. Features multiple floors, private parking, and modern amenities. Great for large families.",
      amenities: ["Parking", "Garden", "Security", "Power Backup", "Children's Play Area"],
      ownerName: "Suresh Reddy",
      ownerPhone: "+91 98765 44444",
      ownerEmail: "suresh@example.com"
    }
  ];

  const property = properties.find(p => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">Property Not Found</h1>
          <Button onClick={() => navigate("/properties")}>
            Back to Properties
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative mb-6">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-96 object-cover rounded-lg"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge variant={property.type === "rent" ? "default" : "secondary"}>
                  For {property.type === "rent" ? "Rent" : "Sale"}
                </Badge>
                {property.available ? (
                  <Badge className="bg-green-500 hover:bg-green-600">Available</Badge>
                ) : (
                  <Badge variant="destructive">Not Available</Badge>
                )}
              </div>
            </div>

            <h1 className="text-4xl font-bold mb-4">{property.title}</h1>
            
            <div className="flex items-center text-muted-foreground mb-6">
              <MapPin className="h-5 w-5 mr-2" />
              <span className="text-lg">{property.location}</span>
            </div>

            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center">
                <Bed className="h-5 w-5 mr-2 text-primary" />
                <span className="font-semibold">{property.bedrooms} Bedrooms</span>
              </div>
              <div className="flex items-center">
                <Bath className="h-5 w-5 mr-2 text-primary" />
                <span className="font-semibold">{property.bathrooms} Bathrooms</span>
              </div>
              <div className="flex items-center">
                <Square className="h-5 w-5 mr-2 text-primary" />
                <span className="font-semibold">{property.area}</span>
              </div>
            </div>

            <Card className="mb-6">
              <CardContent className="pt-6">
                <h2 className="text-2xl font-semibold mb-4">Description</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {property.description}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.amenities.map((amenity, index) => (
                    <div
                      key={index}
                      className="flex items-center p-3 bg-secondary/50 rounded-lg"
                    >
                      <span className="text-sm font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="pt-6">
                <div className="mb-6">
                  <p className="text-3xl font-bold text-primary mb-1">
                    {property.price}
                  </p>
                  {property.type === "rent" && (
                    <p className="text-sm text-muted-foreground">per month</p>
                  )}
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-3">Owner Details</h3>
                  <div className="space-y-3">
                    <p className="font-medium">{property.ownerName}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Phone className="h-4 w-4 mr-2" />
                      <span>{property.ownerPhone}</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Mail className="h-4 w-4 mr-2" />
                      <span>{property.ownerEmail}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Owner
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PropertyDetails;
