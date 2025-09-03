'use client';
import { useState, useEffect } from 'react';
import { useApp } from '../../app/context/AppContext';
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Star, 
  Clock,
  User,
  Car,
  Navigation,
  XCircle,
  CheckCircle,
  AlertCircle,
  Loader
} from 'lucide-react';
import { formatCurrency, formatDuration } from '../../utils/calculation';
import LoadingSpinner from '../common/LoadingSpinner';

const ActiveRide = () => {
  const { currentRide, users, updateRideStatus, cancelRide } = useApp();
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [cancellationReason, setCancellationReason] = useState('');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [mockDriverLocation, setMockDriverLocation] = useState({
    lat: 23.8103 + Math.random() * 0.01,
    lng: 90.4125 + Math.random() * 0.01
  });

  const driver = users.find(u => u.id === currentRide?.driverId);

  // Simulate driver movement
  useEffect(() => {
    if (currentRide?.status === 'in_progress') {
      const interval = setInterval(() => {
        setMockDriverLocation(prev => ({
          lat: prev.lat + (Math.random() - 0.5) * 0.001,
          lng: prev.lng + (Math.random() - 0.5) * 0.001
        }));
      }, 5000);
      
      return () => clearInterval(interval);
    }
  }, [currentRide?.status]);

  // Auto-progress ride status for demo
  useEffect(() => {
    if (!currentRide) return;

    const progressRide = () => {
      if (currentRide.status === 'pending') {
        // Auto-assign driver after 3-7 seconds
        setTimeout(() => {
          const availableDrivers = users.filter(u => u.type === 'rider' && u.isAvailable);
          if (availableDrivers.length > 0) {
            const randomDriver = availableDrivers[Math.floor(Math.random() * availableDrivers.length)];
            updateRideStatus(currentRide.id, 'accepted', randomDriver.id);
          }
        }, Math.random() * 4000 + 3000);
      } else if (currentRide.status === 'accepted') {
        // Auto-start trip after 8-12 seconds
        setTimeout(() => {
          updateRideStatus(currentRide.id, 'in_progress');
        }, Math.random() * 4000 + 8000);
      }
    };

    progressRide();
  }, [currentRide?.status]);

  const getStatusConfig = (status) => {
    switch (status) {
      case 'pending':
        return {
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          icon: Loader,
          title: 'Finding Your Driver',
          description: 'We\'re looking for the best driver for your trip...'
        };
      case 'accepted':
        return {
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          icon: CheckCircle,
          title: 'Driver Assigned',
          description: 'Your driver is on the way to pick you up'
        };
      case 'in_progress':
        return {
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          icon: Navigation,
          title: 'On Your Way',
          description: 'Enjoy your ride to the destination'
        };
      case 'completed':
        return {
          color: 'text-gray-600',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
          icon: CheckCircle,
          title: 'Trip Completed',
          description: 'Thank you for riding with us!'
        };
      case 'cancelled':
        return {
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          icon: XCircle,
          title: 'Trip Cancelled',
          description: 'Your trip has been cancelled'
        };
      default:
        return {
          color: 'text-gray-600',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
          icon: AlertCircle,
          title: 'Unknown Status',
          description: 'Please contact support'
        };
    }
  };

  const handleCancelRide = () => {
    if (!cancellationReason.trim()) {
      return;
    }
    
    cancelRide(currentRide.id, cancellationReason);
    setShowCancelModal(false);
    setCancellationReason('');
  };

  const handleCompleteRide = () => {
    updateRideStatus(currentRide.id, 'completed');
    setShowRatingModal(true);
  };

  const submitRating = () => {
    // In a real app, this would submit the rating to the backend
    console.log('Rating submitted:', { rating, feedback });
    setShowRatingModal(false);
    setRating(5);
    setFeedback('');
  };

  if (!currentRide) {
    return null;
  }

  const statusConfig = getStatusConfig(currentRide.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Trip Status Header */}
      <div className={`rounded-lg p-6 ${statusConfig.bgColor} ${statusConfig.borderColor} border-2`}>
        <div className="flex items-center space-x-3 mb-4">
          <StatusIcon className={`${statusConfig.color} ${currentRide.status === 'pending' ? 'animate-spin' : ''}`} size={24} />
          <div>
            <h1 className={`text-xl font-bold ${statusConfig.color}`}>
              {statusConfig.title}
            </h1>
            <p className="text-gray-600 text-sm">
              {statusConfig.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Trip ID:</span>
            <span className="font-medium ml-2">#{currentRide.id}</span>
          </div>
          <div>
            <span className="text-gray-600">Fare:</span>
            <span className="font-medium ml-2 text-green-600">
              {formatCurrency(currentRide.fare)}
            </span>
          </div>
        </div>
      </div>

      {/* Trip Details */}
      <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-800">Trip Details</h2>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <MapPin className="text-green-500 mt-1" size={16} />
            <div>
              <p className="text-sm text-gray-600">Pickup</p>
              <p className="font-medium">{currentRide.pickup}</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <MapPin className="text-red-500 mt-1" size={16} />
            <div>
              <p className="text-sm text-gray-600">Destination</p>
              <p className="font-medium">{currentRide.destination}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Car className="text-blue-500" size={16} />
            <div>
              <p className="text-sm text-gray-600">Vehicle</p>
              <p className="font-medium">{currentRide.vehicleType}</p>
            </div>
          </div>

          {currentRide.scheduledTime && (
            <div className="flex items-center space-x-3">
              <Clock className="text-purple-500" size={16} />
              <div>
                <p className="text-sm text-gray-600">Scheduled Time</p>
                <p className="font-medium">
                  {new Date(currentRide.scheduledTime).toLocaleString()}
                </p>
              </div>
            </div>
          )}
        </div>

        {currentRide.notes && (
          <div className="bg-gray-50 rounded-lg p-3 mt-4">
            <p className="text-sm text-gray-600">Special Instructions:</p>
            <p className="text-sm font-medium">{currentRide.notes}</p>
          </div>
        )}
      </div>

      {/* Driver Information */}
      {driver && currentRide.status !== 'pending' && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Your Driver</h2>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                {driver.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-medium text-gray-800 text-lg">{driver.name}</h3>
                <div className="flex items-center space-x-1 mb-1">
                  <Star className="text-yellow-500 fill-current" size={16} />
                  <span className="text-sm font-medium">{driver.rating}</span>
                  <span className="text-sm text-gray-600">({driver.totalTrips || 150} trips)</span>
                </div>
                <div className="text-sm text-gray-600">
                  <p>{driver.vehicleType} • {driver.vehicleNumber}</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="p-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors">
                <Phone size={20} />
              </button>
              <button className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                <MessageCircle size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Tracking (Mock) */}
      {['accepted', 'in_progress'].includes(currentRide.status) && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Live Tracking</h2>
          
          <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center relative">
            <Navigation size={32} className="text-gray-400" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-600 font-medium">Map View</p>
                <p className="text-sm text-gray-500">Live tracking enabled</p>
                {currentRide.status === 'accepted' && (
                  <p className="text-sm text-blue-600 mt-1">Driver is 3 min away</p>
                )}
                {currentRide.status === 'in_progress' && (
                  <p className="text-sm text-green-600 mt-1">
                    ETA: {formatDuration((currentRide.estimatedDuration || 15) - 5)}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-3">
        {currentRide.status === 'pending' && (
          <button
            onClick={() => setShowCancelModal(true)}
            className="w-full btn-danger py-3"
          >
            Cancel Ride
          </button>
        )}

        {currentRide.status === 'in_progress' && (
          <button
            onClick={handleCompleteRide}
            className="w-full btn-success py-3"
          >
            Mark as Completed
          </button>
        )}

        {currentRide.status === 'completed' && !showRatingModal && (
          <button
            onClick={() => setShowRatingModal(true)}
            className="w-full btn-primary py-3"
          >
            Rate Your Trip
          </button>
        )}
      </div>

      {/* Cancellation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Cancel Ride?</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for cancellation
              </label>
              <select
                value={cancellationReason}
                onChange={(e) => setCancellationReason(e.target.value)}
                className="input-field"
              >
                <option value="">Select a reason</option>
                <option value="driver_taking_too_long">Driver taking too long</option>
                <option value="change_of_plans">Change of plans</option>
                <option value="found_alternative">Found alternative transport</option>
                <option value="emergency">Emergency</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 btn-secondary py-3"
              >
                Keep Ride
              </button>
              <button
                onClick={handleCancelRide}
                disabled={!cancellationReason}
                className="flex-1 btn-danger py-3"
              >
                Cancel Ride
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rating Modal */}
      {showRatingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
              How was your trip?
            </h3>
            
            {driver && (
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-2">
                  {driver.name.charAt(0)}
                </div>
                <p className="font-medium">{driver.name}</p>
              </div>
            )}

            <div className="mb-6">
              <p className="text-center text-gray-600 mb-3">Rate your experience</p>
              <div className="flex justify-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className={`p-1 ${rating >= star ? 'text-yellow-500' : 'text-gray-300'} hover:text-yellow-500 transition-colors`}
                  >
                    <Star size={32} fill="currentColor" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share your feedback (optional)"
                rows={3}
                className="input-field resize-none"
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowRatingModal(false)}
                className="flex-1 btn-secondary py-3"
              >
                Skip
              </button>
              <button
                onClick={submitRating}
                className="flex-1 btn-primary py-3"
              >
                Submit Rating
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveRide;