'use client';
import { useState, useEffect } from 'react';
import { useApp } from '../../app/context/AppContext';
import { VEHICLE_TYPES } from '../../utils/constants';
import { 
  MapPin, 
  Clock, 
  CreditCard, 
  Calendar,
  ArrowRight,
  Star,
  Info,
  CheckCircle
} from 'lucide-react';
import { validateRequired, validateScheduledTime } from '../../utils/validation';
import { calculateFare, formatCurrency, formatDuration } from '../../utils/calculation';
import LoadingSpinner from '../common/LoadingSpinner';

const BookRide = () => {
  const { bookRide, vehicleTypes, savedLocations, currentUser, loading } = useApp();
  
  const [formData, setFormData] = useState({
    pickup: '',
    destination: '',
    vehicleType: '',
    rideType: 'immediate',
    scheduledTime: '',
    paymentMethod: '',
    notes: ''
  });
  const [vehicleFareEstimates, setVehicleFareEstimates] = useState({});
  
  const [step, setStep] = useState(1); // 1: Details, 2: Vehicle Selection, 3: Payment
  const [fareEstimate, setFareEstimate] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
  if (step === 2) {
    // Calculate fare estimates for all vehicles
    const estimates = {};
    const mockDistance = Math.random() * 15 + 3; // 3-18 km
    const mockTime = Math.random() * 25 + 10; // 10-35 minutes
    
    Object.entries(VEHICLE_TYPES).forEach(([key, vehicle]) => {
      try {
        const estimate = calculateFare(mockDistance, mockTime, key);
        estimates[key] = {
          ...estimate,
          distance: mockDistance,
          estimatedTime: mockTime
        };
      } catch (error) {
        console.error(`Error calculating fare for ${key}:`, error);
        estimates[key] = { totalFare: 0, distance: mockDistance, estimatedTime: mockTime };
      }
    });
    
    setVehicleFareEstimates(estimates);
  }
}, [step]);

  // Clear validation errors when form changes
  useEffect(() => {
    if (Object.keys(validationErrors).length > 0) {
      setValidationErrors({});
    }
  }, [formData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLocationSelect = (location, field) => {
    setFormData(prev => ({
      ...prev,
      [field]: location.address
    }));
  };

const handleStepOne = () => {
  console.log('🔥 Button clicked!');
  console.log('📝 Form data:', formData);
  
  // Step 1 specific validation - only validate pickup, destination, scheduled time
  const errors = {};
  
  // Use individual validation functions instead of validateRideBooking
  const pickupValidation = validateRequired(formData.pickup, 'Pickup location');
  const destinationValidation = validateRequired(formData.destination, 'Destination');
  
  if (!pickupValidation.isValid) {
    errors.pickup = pickupValidation.errors[0];
  }
  if (!destinationValidation.isValid) {
    errors.destination = destinationValidation.errors[0];
  }
  
  // Check scheduled time for scheduled rides
  if (formData.rideType === 'scheduled') {
    const scheduledValidation = validateScheduledTime(formData.scheduledTime);
    if (!scheduledValidation.isValid) {
      errors.scheduledTime = scheduledValidation.errors[0];
    }
  }
  
  // Check if pickup and destination are different
  if (formData.pickup && formData.destination && 
      formData.pickup.trim().toLowerCase() === formData.destination.trim().toLowerCase()) {
    errors.destination = 'Destination must be different from pickup location';
  }
  
  if (Object.keys(errors).length > 0) {
    setValidationErrors(errors);
    return;
  }
  
  setValidationErrors({});
  setStep(2);
};

const handleVehicleSelection = (vehicleKey, vehicleData) => {
  setFormData(prev => ({
    ...prev,
    vehicleType: vehicleKey // Store the key (ECONOMY, COMFORT, PREMIUM)
  }));
  
  // Get the fare estimate we already calculated
  const estimate = vehicleFareEstimates[vehicleKey];
  
  if (estimate) {
    setFareEstimate({
      ...estimate,
      vehicleType: vehicleData, // Store full vehicle data for display
      pickup: formData.pickup,
      destination: formData.destination
    });
    
    setStep(3);
  } else {
    console.error('No fare estimate found for vehicle type:', vehicleKey);
  }
};

  const handlePaymentMethod = (method) => {
    setFormData(prev => ({
      ...prev,
      paymentMethod: method
    }));
  };

const handleBookRide = async () => {
  console.log('🚀 Book ride button clicked');
  console.log('💰 Payment method:', formData.paymentMethod);
  console.log('📊 Fare estimate:', fareEstimate);
  
  if (!formData.paymentMethod) {
    setValidationErrors({ paymentMethod: 'Please select a payment method' });
    return;
  }

  setIsSubmitting(true);
  
  try {
    const rideData = {
      ...formData,
      distance: fareEstimate?.distance || 5,
      estimatedDuration: fareEstimate?.estimatedTime || 15,
      fare: fareEstimate?.totalFare || 10
    };
    
    console.log('📝 Ride data being sent:', rideData);
    
    const result = await bookRide(rideData);
    
    
    console.log('✅ Booking result:', result);
    
    if (result.success) {
      // Reset form
      setFormData({
        pickup: '',
        destination: '',
        vehicleType: '',
        rideType: 'immediate',
        scheduledTime: '',
        paymentMethod: '',
        notes: ''
      });
      setStep(1);
      setFareEstimate(null);
    } else {
      console.error('❌ Booking failed:', result.error);
    }
  } catch (error) {
    console.error('💥 Booking error:', error);
  } finally {
    setIsSubmitting(false);
  }
};

  const paymentMethods = [
    { id: 'cash', name: 'Cash', icon: '💵', description: 'Pay with cash to driver' },
    { id: 'card', name: 'Credit/Debit Card', icon: '💳', description: 'Pay with saved card' },
    { id: 'wallet', name: 'Digital Wallet', icon: '📱', description: 'Pay with app wallet' }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Book Your Ride</h1>
        <p className="text-gray-600">Get a safe, reliable ride to your destination</p>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {[1, 2, 3].map((stepNum) => (
          <div key={stepNum} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= stepNum
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-600'
            }`}>
              {step > stepNum ? <CheckCircle size={16} /> : stepNum}
            </div>
            {stepNum < 3 && (
              <div className={`w-16 h-0.5 mx-2 ${
                step > stepNum ? 'bg-blue-600' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Ride Details */}
      {step === 1 && (
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          <h2 className="text-lg font-semibold text-gray-800">Where are you going?</h2>

          {/* Ride Type Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              type="button"
              onClick={() => handleInputChange({ target: { name: 'rideType', value: 'immediate' }})}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                formData.rideType === 'immediate'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Clock size={16} className="inline mr-2" />
              Book Now
            </button>
            <button
              type="button"
              onClick={() => handleInputChange({ target: { name: 'rideType', value: 'scheduled' }})}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                formData.rideType === 'scheduled'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Calendar size={16} className="inline mr-2" />
              Schedule Later
            </button>
          </div>

          {/* Location Inputs */}
          <div className="space-y-4">
            {/* Pickup Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pickup Location
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="pickup"
                  value={formData.pickup}
                  onChange={handleInputChange}
                  placeholder="Enter pickup location"
                  className={`input-field pl-10 ${validationErrors.pickup ? 'input-error' : ''}`}
                />
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500" size={18} />
              </div>
              {validationErrors.pickup && (
                <p className="text-red-500 text-xs mt-1">{validationErrors.pickup}</p>
              )}
            </div>

            {/* Destination */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destination
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="destination"
                  value={formData.destination}
                  onChange={handleInputChange}
                  placeholder="Enter destination"
                  className={`input-field pl-10 ${validationErrors.destination ? 'input-error' : ''}`}
                />
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-red-500" size={18} />
              </div>
              {validationErrors.destination && (
                <p className="text-red-500 text-xs mt-1">{validationErrors.destination}</p>
              )}
            </div>

            {/* Saved Locations */}
            {savedLocations.filter(loc => loc.userId === currentUser.id).length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Quick Select:</p>
                <div className="flex flex-wrap gap-2">
                  {savedLocations
                    .filter(loc => loc.userId === currentUser.id)
                    .slice(0, 3)
                    .map((location) => (
                      <button
                        key={location.id}
                        type="button"
                        onClick={() => handleLocationSelect(location, 'destination')}
                        className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs hover:bg-blue-100 transition-colors"
                      >
                        {location.name}
                      </button>
                    ))
                  }
                </div>
              </div>
            )}
          </div>

          {/* Scheduled Time */}
          {formData.rideType === 'scheduled' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Schedule Date & Time
              </label>
              <input
                type="datetime-local"
                name="scheduledTime"
                value={formData.scheduledTime}
                onChange={handleInputChange}
                min={new Date(Date.now() + 15 * 60 * 1000).toISOString().slice(0, 16)}
                className={`input-field ${validationErrors.scheduledTime ? 'input-error' : ''}`}
              />
              {validationErrors.scheduledTime && (
                <p className="text-red-500 text-xs mt-1">{validationErrors.scheduledTime}</p>
              )}
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Special Instructions (Optional)
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              placeholder="Any special instructions for your driver..."
              rows={3}
              className="input-field resize-none"
            />
          </div>

          {/* Continue Button */}
          <button
            type="button"
            onClick={handleStepOne}
            className="w-full btn-primary flex items-center justify-center space-x-2 py-3"
          >
            <span>Continue to Vehicle Selection</span>
            <ArrowRight size={18} />
          </button>
        </div>
      )}

      {/* Step 2: Vehicle Selection */}
      {step === 2 && (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold text-gray-800">Choose Your Ride</h2>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="text-blue-600 hover:text-blue-700 text-sm"
      >
        ← Back
      </button>
    </div>

    <div className="grid gap-4">
      {Object.entries(VEHICLE_TYPES).map(([key, vehicle]) => {
        const fareEstimate = vehicleFareEstimates[key];
        
        return (
          <div
            key={key}
            onClick={() => handleVehicleSelection(key, vehicle)}
            className="bg-white rounded-lg border border-gray-200 p-4 cursor-pointer hover:border-blue-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-3xl">{vehicle.icon}</div>
                <div>
                  <h3 className="font-medium text-gray-800">{vehicle.displayName}</h3>
                  <p className="text-sm text-gray-600">{vehicle.description}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                      4 seats
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star size={12} className="text-yellow-500 fill-current" />
                      <span className="text-xs text-gray-600">4.8</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {vehicle.features.slice(0, 3).map((feature, index) => (
                      <span key={index} className="text-xs text-blue-600 bg-blue-50 px-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-800">
                  {fareEstimate ? formatCurrency(fareEstimate.totalFare) : 'Calculating...'}
                </p>
                <p className="text-xs text-gray-500">
                  ~{fareEstimate ? fareEstimate.distance.toFixed(1) : '8'}km estimate
                </p>
                <p className="text-xs text-green-600">
                  {fareEstimate ? formatDuration(fareEstimate.estimatedTime) : '3-8 min'}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>

    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <div className="flex items-start space-x-2">
        <Info size={16} className="text-blue-600 mt-0.5" />
        <div>
          <p className="text-sm text-blue-800 font-medium">Fare Estimate</p>
          <p className="text-xs text-blue-600">
            Final fare will be calculated based on actual distance and time
          </p>
        </div>
      </div>
    </div>
  </div>
)}

      {/* Step 3: Payment Selection */}
      {step === 3 && fareEstimate && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">Payment & Confirmation</h2>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="text-blue-600 hover:text-blue-700 text-sm"
            >
              ← Back
            </button>
          </div>

          {/* Trip Details */}
<div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
  <h3 className="font-medium text-gray-800 mb-3">Trip Details</h3>
  <div className="space-y-3">
    <div className="flex items-start space-x-3">
      <MapPin className="text-green-500 mt-0.5" size={16} />
      <div>
        <p className="text-sm text-gray-600">Pickup</p>
        <p className="font-medium">{fareEstimate.pickup}</p>
      </div>
    </div>
    <div className="flex items-start space-x-3">
      <MapPin className="text-red-500 mt-0.5" size={16} />
      <div>
        <p className="text-sm text-gray-600">Destination</p>
        <p className="font-medium">{fareEstimate.destination}</p>
      </div>
    </div>
    <div className="flex items-start space-x-3">
      <Clock className="text-blue-500 mt-0.5" size={16} />
      <div>
        <p className="text-sm text-gray-600">Estimated Time</p>
        <p className="font-medium">{formatDuration(fareEstimate.estimatedTime)}</p>
      </div>
    </div>
  </div>
</div>

          {/* Fare Breakdown */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-medium text-gray-800 mb-3">Fare Estimate</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
  <span>Base Fare ({fareEstimate.vehicleType.name})</span>
  <span>{formatCurrency(fareEstimate.baseFare)}</span>
</div>
              <div className="flex justify-between">
                <span>Distance ({fareEstimate.distance.toFixed(1)} km)</span>
                <span>{formatCurrency(fareEstimate.distanceFare)}</span>
              </div>
              <div className="flex justify-between">
                <span>Time ({formatDuration(fareEstimate.estimatedTime)})</span>
                <span>{formatCurrency(fareEstimate.timeFare)}</span>
              </div>
              <div className="flex justify-between">
                <span>Platform Fee</span>
                <span>{formatCurrency(fareEstimate.platformFee)}</span>
              </div>
              <div className="flex justify-between">
                <span>Service Tax</span>
                <span>{formatCurrency(fareEstimate.serviceTax)}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between font-medium">
                <span>Total</span>
                <span className="text-green-600">{formatCurrency(fareEstimate.totalFare)}</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <h3 className="font-medium text-gray-800 mb-3">Payment Method</h3>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  onClick={() => handlePaymentMethod(method.id)}
                  className={`bg-white rounded-lg border-2 p-4 cursor-pointer transition-all ${
                    formData.paymentMethod === method.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{method.icon}</span>
                    <div>
                      <h4 className="font-medium text-gray-800">{method.name}</h4>
                      <p className="text-sm text-gray-600">{method.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {validationErrors.paymentMethod && (
              <p className="text-red-500 text-xs mt-2">{validationErrors.paymentMethod}</p>
            )}
          </div>

          {/* Confirmation */}
          <button
            type="button"
            onClick={handleBookRide}
            disabled={isSubmitting}
            className="w-full btn-primary flex items-center justify-center space-x-2 py-4 text-lg"
          >
            {isSubmitting ? (
              <LoadingSpinner size="small" color="white" />
            ) : (
              <>
                <span>Confirm & Book Ride</span>
                <span className="font-bold">{formatCurrency(fareEstimate.totalFare)}</span>
              </>
            )}
          </button>

          <p className="text-xs text-gray-500 text-center">
            By booking this ride, you agree to our terms and conditions
          </p>
        </div>
      )}
    </div>
  );
};

export default BookRide;