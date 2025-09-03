'use client';
import { useState, useEffect } from 'react';
import { useApp } from '../../app/context/AppContext';
import { 
  MapPin, 
  Clock, 
  DollarSign, 
  User, 
  Phone, 
  MessageCircle,
  CheckCircle,
  XCircle,
  Navigation,
  Star,
  AlertCircle,
  Timer,
  Car
} from 'lucide-react';
import { formatCurrency, formatDuration, calculateDistance } from '../../utils/calculation';

const RideRequests = ({ isOnline }) => {
  const { rides, currentUser, updateRideStatus, users } = useApp();
  const [activeRideId, setActiveRideId] = useState(null);
  const [requestTimeout, setRequestTimeout] = useState(null);

  // Filter rides for current driver
  const driverRides = rides.filter(ride => 
    ride.status === 'pending' || 
    (ride.driverId === currentUser?.id && !['completed', 'cancelled'].includes(ride.status))
  );

  // Separate pending requests and assigned rides
  const pendingRequests = driverRides.filter(ride => ride.status === 'pending');
  const assignedRides = driverRides.filter(ride => ride.driverId === currentUser?.id);

  // Auto-decline timeout for ride requests
  useEffect(() => {
    if (pendingRequests.length > 0 && isOnline) {
      const timeoutId = setTimeout(() => {
        // Auto-decline the oldest request after 30 seconds
        const oldestRequest = pendingRequests[0];
        if (oldestRequest) {
          console.log('Auto-declining request due to timeout:', oldestRequest.id);
        }
      }, 30000);
      
      setRequestTimeout(timeoutId);
      return () => clearTimeout(timeoutId);
    }
  }, [pendingRequests, isOnline]);

  const handleAcceptRide = (rideId) => {
    updateRideStatus(rideId, 'accepted', currentUser.id);
    setActiveRideId(rideId);
    if (requestTimeout) {
      clearTimeout(requestTimeout);
      setRequestTimeout(null);
    }
  };

  const handleDeclineRide = (rideId) => {
    // In a real app, this would just remove it from this driver's queue
    // For demo purposes, we'll leave it as pending for other drivers
    console.log('Ride declined:', rideId);
  };

  const handleStartTrip = (rideId) => {
    updateRideStatus(rideId, 'in_progress');
  };

  const handleCompleteTrip = (rideId) => {
    updateRideStatus(rideId, 'completed');
    setActiveRideId(null);
  };

  const getPassengerInfo = (userId) => {
    return users.find(u => u.id === userId);
  };

  const calculateETA = (pickup, destination) => {
    // Mock ETA calculation
    const distance = Math.random() * 15 + 5; // 5-20 minutes
    return Math.round(distance);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'accepted': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'in_progress': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  if (!isOnline) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Car className="text-gray-400" size={48} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">You're Offline</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Turn online to start receiving ride requests from passengers in your area.
        </p>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 max-w-md mx-auto">
          <p className="text-yellow-800 text-sm">
            💡 <strong>Tip:</strong> Peak hours are usually 7-9 AM, 12-2 PM, and 5-8 PM
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Ride Requests</h1>
          <p className="text-gray-600">Manage incoming ride requests and active trips</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{pendingRequests.length}</p>
            <p className="text-sm text-gray-600">Pending</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{assignedRides.length}</p>
            <p className="text-sm text-gray-600">Active</p>
          </div>
        </div>
      </div>

      {/* Pending Ride Requests */}
      {pendingRequests.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
            <AlertCircle className="text-yellow-600" size={20} />
            <span>New Ride Requests</span>
          </h2>

          {pendingRequests.map((ride) => {
            const passenger = getPassengerInfo(ride.userId);
            const eta = calculateETA(ride.pickup, ride.destination);
            
            return (
              <div key={ride.id} className="bg-white border-2 border-yellow-300 rounded-lg p-6 shadow-lg animate-pulse-slow">
                {/* Request Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Timer className="text-yellow-600" size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">New Ride Request</h3>
                      <p className="text-sm text-yellow-600">⏱️ Auto-declines in 30s</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">
                      {formatCurrency(ride.fare)}
                    </p>
                    <p className="text-sm text-gray-600">{eta} min trip</p>
                  </div>
                </div>

                {/* Passenger Info */}
                {passenger && (
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                        {passenger.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{passenger.name}</p>
                        <p className="text-sm text-gray-600">{passenger.phone}</p>
                      </div>
                      <div className="ml-auto flex space-x-2">
                        <button className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700">
                          <Phone size={16} />
                        </button>
                        <button className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700">
                          <MessageCircle size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Trip Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <MapPin className="text-green-500 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <p className="text-sm text-gray-600">Pickup</p>
                        <p className="font-medium text-gray-800">{ride.pickup}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <MapPin className="text-red-500 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <p className="text-sm text-gray-600">Destination</p>
                        <p className="font-medium text-gray-800">{ride.destination}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Vehicle:</span>
                      <span className="font-medium">{ride.vehicleType}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Payment:</span>
                      <span className="font-medium capitalize">{ride.paymentMethod}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Distance:</span>
                      <span className="font-medium">{(ride.distance || 8).toFixed(1)} km</span>
                    </div>
                  </div>
                </div>

                {/* Special Instructions */}
                {ride.notes && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                    <p className="text-sm text-blue-800">
                      <strong>Special Instructions:</strong> {ride.notes}
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleAcceptRide(ride.id)}
                    className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center space-x-2"
                  >
                    <CheckCircle size={18} />
                    <span>Accept Ride</span>
                  </button>
                  <button
                    onClick={() => handleDeclineRide(ride.id)}
                    className="flex-1 bg-gray-600 text-white py-3 px-4 rounded-lg hover:bg-gray-700 transition-colors font-medium flex items-center justify-center space-x-2"
                  >
                    <XCircle size={18} />
                    <span>Decline</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Active/Assigned Rides */}
      {assignedRides.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
            <Car className="text-blue-600" size={20} />
            <span>Your Active Rides</span>
          </h2>

          {assignedRides.map((ride) => {
            const passenger = getPassengerInfo(ride.userId);
            
            return (
              <div key={ride.id} className={`bg-white border rounded-lg p-6 shadow-sm ${getStatusColor(ride.status)}`}>
                {/* Status Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      ride.status === 'accepted' ? 'bg-blue-500' : 'bg-green-500'
                    }`}></div>
                    <h3 className="font-bold text-gray-800">
                      {ride.status === 'accepted' ? 'Head to Pickup' : 'Trip in Progress'}
                    </h3>
                    <span className="text-sm text-gray-500">#{ride.id}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-green-600">
                      {formatCurrency(ride.fare)}
                    </p>
                    <p className="text-sm text-gray-600">Trip fare</p>
                  </div>
                </div>

                {/* Passenger Info */}
                {passenger && (
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                          {passenger.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{passenger.name}</p>
                          <div className="flex items-center space-x-1">
                            <Star className="text-yellow-500 fill-current" size={12} />
                            <span className="text-sm text-gray-600">4.8</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700">
                          <Phone size={16} />
                        </button>
                        <button className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700">
                          <MessageCircle size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation */}
                <div className="bg-gray-100 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-800">
                        {ride.status === 'accepted' ? 'Navigate to Pickup' : 'Navigate to Destination'}
                      </p>
                      <p className="text-sm text-gray-600 truncate">
                        {ride.status === 'accepted' ? ride.pickup : ride.destination}
                      </p>
                    </div>
                    <button className="btn-primary flex items-center space-x-2">
                      <Navigation size={16} />
                      <span>Navigate</span>
                    </button>
                  </div>
                </div>

                {/* Trip Details */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-gray-600">Vehicle:</span>
                    <span className="font-medium ml-2">{ride.vehicleType}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Payment:</span>
                    <span className="font-medium ml-2 capitalize">{ride.paymentMethod}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Distance:</span>
                    <span className="font-medium ml-2">{(ride.distance || 8).toFixed(1)} km</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Started:</span>
                    <span className="font-medium ml-2">
                      {new Date(ride.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  {ride.status === 'accepted' && (
                    <button
                      onClick={() => handleStartTrip(ride.id)}
                      className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Start Trip
                    </button>
                  )}
                  
                  {ride.status === 'in_progress' && (
                    <button
                      onClick={() => handleCompleteTrip(ride.id)}
                      className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                      Complete Trip
                    </button>
                  )}
                  
                  <button className="px-4 py-3 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors">
                    Report Issue
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* No Rides Available */}
      {pendingRequests.length === 0 && assignedRides.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Car className="text-green-600" size={48} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Ride Requests</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            You're online and ready to receive ride requests. New requests will appear here automatically.
          </p>
          
          {/* Tips for drivers */}
          <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-medium text-green-800 mb-2">💰 Maximize Earnings</h3>
              <p className="text-sm text-green-700">
                Stay in high-demand areas like airports, shopping centers, and business districts
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-medium text-blue-800 mb-2">📱 Stay Alert</h3>
              <p className="text-sm text-blue-700">
                Keep your app open and phone nearby. Ride requests expire quickly!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RideRequests;