import React, { useEffect, useState } from "react";
import { ref, get, push, set } from "firebase/database";
import { database } from "../firebase";
import { useNavigate } from "react-router-dom";
import { 
  MapPin, 
  Star, 
  Phone, 
  Mail, 
  Briefcase, 
  Calendar,
  Clock,
  ArrowLeft,
  Filter,
  Navigation,
  Award,
  TrendingUp
} from "lucide-react";

const FindService = () => {
  const [providers, setProviders] = useState([]);
  const [filteredProviders, setFilteredProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("distance");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [bookingDetails, setBookingDetails] = useState({
    date: "",
    time: "",
    description: ""
  });
  const navigate = useNavigate();

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          // Default location (fallback)
          setUserLocation({
            latitude: 13.0827, // Chennai coordinates
            longitude: 80.2707
          });
        }
      );
    } else {
      // Default location if geolocation not supported
      setUserLocation({
        latitude: 13.0827,
        longitude: 80.2707
      });
    }
  }, []);

  // Fetch approved providers from Firebase
  useEffect(() => {
    const fetchProviders = async () => {
      try {
        setLoading(true);
        const providersSnapshot = await get(ref(database, "providers"));
        
        if (providersSnapshot.exists()) {
          const providersData = Object.entries(providersSnapshot.val())
            .map(([id, data]) => ({
              id,
              ...data
            }))
            .filter(provider => provider.status === "approved"); // Only approved providers

          setProviders(providersData);
          setFilteredProviders(providersData);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching providers:", error);
        setLoading(false);
      }
    };

    fetchProviders();
  }, []);

  // KNN Algorithm - Calculate distance between two coordinates
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return distance; // Distance in kilometers
  };

  const toRad = (value) => {
    return (value * Math.PI) / 180;
  };

  // Apply KNN and filters
  useEffect(() => {
    if (!userLocation || providers.length === 0) return;

    let filtered = [...providers];

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(provider =>
        provider.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.serviceType?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.location?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(provider => 
        provider.serviceType?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Calculate distance for each provider using KNN
    filtered = filtered.map(provider => {
      // Parse provider location coordinates
      // Assuming provider has latitude and longitude stored
      const providerLat = parseFloat(provider.latitude) || 13.0827;
      const providerLon = parseFloat(provider.longitude) || 80.2707;

      const distance = calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        providerLat,
        providerLon
      );

      return {
        ...provider,
        distance: distance.toFixed(2)
      };
    });

    // Sort providers
    if (sortBy === "distance") {
      filtered.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === "experience") {
      filtered.sort((a, b) => {
        const expA = parseInt(a.experience) || 0;
        const expB = parseInt(b.experience) || 0;
        return expB - expA;
      });
    }

    setFilteredProviders(filtered);
  }, [providers, userLocation, searchQuery, selectedCategory, sortBy]);

  // Get unique service categories
  const categories = ["all", ...new Set(providers.map(p => p.serviceType).filter(Boolean))];

  // Handle booking
  const handleBooking = async (e) => {
    e.preventDefault();
    
    try {
      const userId = localStorage.getItem("userId") || "guest";
      const bookingRef = ref(database, "bookings");
      const newBookingRef = push(bookingRef);

      await set(newBookingRef, {
        userId: userId,
        providerId: selectedProvider.id,
        providerName: selectedProvider.name,
        providerContact: selectedProvider.contact,
        serviceType: selectedProvider.serviceType,
        date: bookingDetails.date,
        time: bookingDetails.time,
        description: bookingDetails.description,
        status: "pending",
        createdAt: new Date().toISOString(),
        distance: selectedProvider.distance
      });

      alert("Booking request sent successfully! The provider will contact you soon.");
      setShowBookingModal(false);
      setBookingDetails({ date: "", time: "", description: "" });
      
    } catch (error) {
      console.error("Error creating booking:", error);
      alert("Failed to create booking. Please try again.");
    }
  };

  // Render star rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < fullStars ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
          }`}
        />
      );
    }
    return stars;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      
      {/* Header */}
      <div className="bg-white shadow-md border-b-4 border-blue-500">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-6 h-6 text-blue-600" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-blue-900">Find Services</h1>
                <p className="text-blue-600 text-sm mt-1">
                  {filteredProviders.length} service providers near you
                </p>
              </div>
            </div>
            <Navigation className="text-blue-500 w-8 h-8" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search services or providers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === "all" ? "All Categories" : category}
                </option>
              ))}
            </select>

            {/* Sort By */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            >
              <option value="distance">Nearest First</option>
              <option value="rating">Highest Rated</option>
              <option value="experience">Most Experienced</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
            <p className="text-blue-600 mt-4 font-medium text-lg">Finding nearby services...</p>
          </div>
        )}

        {/* No Results */}
        {!loading && filteredProviders.length === 0 && (
          <div className="text-center py-20 bg-white rounded-xl shadow-lg">
            <MapPin className="mx-auto text-gray-300 mb-4" size={64} />
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No services found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Service Providers Grid */}
        {!loading && filteredProviders.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProviders.map((provider) => (
              <div
                key={provider.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-blue-400"
              >
                {/* Provider Header */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                  <div className="flex items-start justify-between mb-3">
                    <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm font-semibold">{provider.distance} km</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{provider.name || "Service Provider"}</h3>
                  <p className="text-blue-100 text-sm">{provider.serviceType || "General Service"}</p>
                </div>

                {/* Provider Details */}
                <div className="p-6">
                  
                  {/* Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {renderStars(provider.rating || 4.5)}
                      </div>
                      <span className="text-sm font-semibold text-gray-700">
                        {provider.rating || "4.5"} ({provider.totalReviews || "23"})
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-xs font-semibold">Top Rated</span>
                    </div>
                  </div>

                  {/* Info Grid */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-gray-700">
                      <MapPin className="w-5 h-5 text-blue-500" />
                      <span className="text-sm">{provider.location || "Location not specified"}</span>
                    </div>
                    
                    <div className="flex items-center gap-3 text-gray-700">
                      <Award className="w-5 h-5 text-blue-500" />
                      <span className="text-sm">{provider.experience || "5 years"} experience</span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-700">
                      <Phone className="w-5 h-5 text-blue-500" />
                      <span className="text-sm">{provider.contact || "N/A"}</span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-700">
                      <Mail className="w-5 h-5 text-blue-500" />
                      <span className="text-sm truncate">{provider.email || "N/A"}</span>
                    </div>
                  </div>

                  {/* Book Button */}
                  <button
                    onClick={() => {
                      setSelectedProvider(provider);
                      setShowBookingModal(true);
                    }}
                    className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-5 h-5" />
                    Book Service
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedProvider && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Book Service</h2>
                  <p className="text-blue-100">{selectedProvider.name}</p>
                </div>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <form onSubmit={handleBooking} className="p-6">
              
              {/* Provider Summary */}
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Service Type</p>
                    <p className="font-semibold text-gray-800">{selectedProvider.serviceType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Distance</p>
                    <p className="font-semibold text-gray-800">{selectedProvider.distance} km away</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Rating</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-gray-800">{selectedProvider.rating || "4.5"}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Experience</p>
                    <p className="font-semibold text-gray-800">{selectedProvider.experience}</p>
                  </div>
                </div>
              </div>

              {/* Booking Form */}
              <div className="space-y-5">
                
                {/* Date */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={bookingDetails.date}
                      onChange={(e) => setBookingDetails({...bookingDetails, date: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    />
                  </div>
                </div>

                {/* Time */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Time *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                    <input
                      type="time"
                      required
                      value={bookingDetails.time}
                      onChange={(e) => setBookingDetails({...bookingDetails, time: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Description *
                  </label>
                  <textarea
                    required
                    rows="4"
                    placeholder="Describe what you need help with..."
                    value={bookingDetails.description}
                    onChange={(e) => setBookingDetails({...bookingDetails, description: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 resize-none"
                  ></textarea>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8">
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FindService;