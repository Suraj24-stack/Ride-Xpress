import { 
  VEHICLE_TYPES, 
  PRICING_CONSTANTS, 
  TIME_CONSTANTS,
  DISTANCE_CONSTANTS 
} from './constants';

/**
 * Calculate fare based on distance, time, and vehicle type
 * @param {number} distance - Distance in kilometers
 * @param {number} time - Time in minutes
 * @param {string} vehicleType - Type of vehicle
 * @param {number} surgeMultiplier - Surge pricing multiplier (default: 1.0)
 * @returns {object} Fare breakdown
 */
export const calculateFare = (distance, time = 26, vehicleType, surgeMultiplier = 1.0) => {
  const vehicle = VEHICLE_TYPES[vehicleType.toUpperCase()];
  
  if (!vehicle) {
    throw new Error(`Invalid vehicle type: ${vehicleType}`);
  }

  // Base fare
  const baseFare = vehicle.baseFare * surgeMultiplier;
  
  // Distance fare
  const distanceFare = distance * vehicle.perKm * surgeMultiplier;
  
  // Time fare
  const timeFare = time * vehicle.perMinute * surgeMultiplier;
  
  // Platform fee
  const platformFee = PRICING_CONSTANTS.PLATFORM_FEE;
  
  // Subtotal
  const subtotal = baseFare + distanceFare + timeFare + platformFee;
  
  // Service tax
  const serviceTax = subtotal * PRICING_CONSTANTS.SERVICE_TAX_RATE;
  
  // Total fare (ensure minimum fare)
  let totalFare = subtotal + serviceTax;
  totalFare = Math.max(totalFare, PRICING_CONSTANTS.MINIMUM_FARE);
  totalFare = Math.min(totalFare, PRICING_CONSTANTS.MAXIMUM_FARE);
  
  // Round to 2 decimal places
  const roundedTotal = Math.round(totalFare * 100) / 100;
  
  return {
    baseFare: Math.round(baseFare * 100) / 100,
    distanceFare: Math.round(distanceFare * 100) / 100,
    timeFare: Math.round(timeFare * 100) / 100,
    platformFee: platformFee,
    serviceTax: Math.round(serviceTax * 100) / 100,
    surgeMultiplier: surgeMultiplier,
    subtotal: Math.round(subtotal * 100) / 100,
    totalFare: roundedTotal,
    breakdown: {
      distance: distance,
      time: time,
      vehicleType: vehicleType,
      pricePerKm: vehicle.perKm,
      pricePerMinute: vehicle.perMinute
    }
  };
};

/**
 * Calculate estimated trip duration based on distance
 * @param {number} distance - Distance in kilometers
 * @param {string} trafficCondition - Traffic condition ('light', 'moderate', 'heavy')
 * @returns {number} Estimated duration in minutes
 */
export const calculateEstimatedDuration = (distance, trafficCondition = 'moderate') => {
  const baseSpeedKmh = {
    light: 40,
    moderate: 30,
    heavy: 20
  };
  
  const speed = baseSpeedKmh[trafficCondition] || baseSpeedKmh.moderate;
  const durationHours = distance / speed;
  const durationMinutes = Math.round(durationHours * 60);
  
  // Add buffer time for stops and delays
  const bufferMinutes = Math.max(2, Math.round(durationMinutes * 0.1));
  
  return durationMinutes + bufferMinutes;
};

/**
 * Calculate driver earnings from a ride
 * @param {number} totalFare - Total fare paid by customer
 * @param {number} commissionRate - Platform commission rate (default: 20%)
 * @returns {object} Earnings breakdown
 */
export const calculateDriverEarnings = (totalFare, commissionRate = PRICING_CONSTANTS.DRIVER_COMMISSION_RATE) => {
  const platformCommission = totalFare * commissionRate;
  const driverEarnings = totalFare - platformCommission;
  
  return {
    totalFare: Math.round(totalFare * 100) / 100,
    platformCommission: Math.round(platformCommission * 100) / 100,
    driverEarnings: Math.round(driverEarnings * 100) / 100,
    commissionRate: commissionRate * 100 // as percentage
  };
};

/**
 * Calculate surge pricing based on demand and supply
 * @param {number} activeRides - Number of active rides in the area
 * @param {number} availableDrivers - Number of available drivers
 * @param {string} timeOfDay - Time period ('peak', 'off-peak', 'night')
 * @param {string} weather - Weather condition ('clear', 'rain', 'storm')
 * @returns {number} Surge multiplier
 */
export const calculateSurgeMultiplier = (activeRides, availableDrivers, timeOfDay = 'off-peak', weather = 'clear') => {
  let surge = 1.0;
  
  // Demand vs Supply ratio
  const demandSupplyRatio = availableDrivers > 0 ? activeRides / availableDrivers : 10;
  
  if (demandSupplyRatio > 3) {
    surge = PRICING_CONSTANTS.SURGE_MULTIPLIER.VERY_HIGH;
  } else if (demandSupplyRatio > 2) {
    surge = PRICING_CONSTANTS.SURGE_MULTIPLIER.HIGH;
  } else if (demandSupplyRatio > 1.5) {
    surge = PRICING_CONSTANTS.SURGE_MULTIPLIER.MEDIUM;
  }
  
  // Time-based adjustments
  if (timeOfDay === 'peak') {
    surge *= 1.2;
  } else if (timeOfDay === 'night') {
    surge *= 1.1;
  }
  
  // Weather-based adjustments
  if (weather === 'rain') {
    surge *= 1.15;
  } else if (weather === 'storm') {
    surge *= 1.3;
  }
  
  // Cap the surge at maximum
  surge = Math.min(surge, PRICING_CONSTANTS.SURGE_MULTIPLIER.VERY_HIGH);
  
  return Math.round(surge * 100) / 100;
};

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {number} lat1 - Latitude of first point
 * @param {number} lon1 - Longitude of first point
 * @param {number} lat2 - Latitude of second point
 * @param {number} lon2 - Longitude of second point
 * @returns {number} Distance in kilometers
 */
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return Math.round(distance * 100) / 100; // Round to 2 decimal places
};

/**
 * Calculate ETA based on current location and destination
 * @param {object} currentLocation - {lat, lng}
 * @param {object} destination - {lat, lng}
 * @param {string} trafficCondition - Traffic condition
 * @returns {object} ETA information
 */
export const calculateETA = (currentLocation, destination, trafficCondition = 'moderate') => {
  const distance = calculateDistance(
    currentLocation.lat, 
    currentLocation.lng, 
    destination.lat, 
    destination.lng
  );
  
  const duration = calculateEstimatedDuration(distance, trafficCondition);
  const arrivalTime = new Date(Date.now() + duration * TIME_CONSTANTS.MINUTE);
  
  return {
    distance: distance,
    duration: duration,
    arrivalTime: arrivalTime,
    formattedETA: formatDuration(duration),
    trafficCondition: trafficCondition
  };
};

/**
 * Format duration in minutes to human-readable string
 * @param {number} minutes - Duration in minutes
 * @returns {string} Formatted duration
 */
export const formatDuration = (minutes) => {
  if (minutes < 60) {
    return `${Math.round(minutes)} min`;
  } else {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = Math.round(minutes % 60);
    if (remainingMinutes === 0) {
      return `${hours} hr`;
    }
    return `${hours} hr ${remainingMinutes} min`;
  }
};

/**
 * Format currency amount
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: 'USD')
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'NPR') => {
  return new Intl.NumberFormat('en-NP', {
    style: 'currency',
    currency: 'NPR',
    minimumFractionDigits: 2
  }).format(amount);
};

/**
 * Calculate cancellation fee based on ride status and time
 * @param {string} rideStatus - Current ride status
 * @param {Date} bookingTime - When the ride was booked
 * @param {Date} cancellationTime - When the ride was cancelled
 * @returns {number} Cancellation fee
 */
export const calculateCancellationFee = (rideStatus, bookingTime, cancellationTime = new Date()) => {
  const timeDifference = cancellationTime.getTime() - bookingTime.getTime();
  const minutesDifference = timeDifference / TIME_CONSTANTS.MINUTE;
  
  // No fee if cancelled within 2 minutes of booking
  if (minutesDifference <= 2) {
    return 0;
  }
  
  // No fee if driver hasn't been assigned
  if (rideStatus === 'pending') {
    return 0;
  }
  
  // Standard cancellation fee after driver is assigned
  return PRICING_CONSTANTS.CANCELLATION_FEE;
};

/**
 * Calculate driver rating impact on earnings
 * @param {number} baseEarnings - Base earnings amount
 * @param {number} rating - Driver rating (1-5)
 * @returns {object} Adjusted earnings with bonus/penalty
 */
export const calculateRatingBonus = (baseEarnings, rating) => {
  let multiplier = 1.0;
  let bonusType = 'none';
  
  if (rating >= 4.8) {
    multiplier = 1.05; // 5% bonus for excellent rating
    bonusType = 'excellent';
  } else if (rating >= 4.5) {
    multiplier = 1.02; // 2% bonus for good rating
    bonusType = 'good';
  } else if (rating < 4.0) {
    multiplier = 0.98; // 2% penalty for poor rating
    bonusType = 'penalty';
  }
  
  const adjustedEarnings = baseEarnings * multiplier;
  const bonus = adjustedEarnings - baseEarnings;
  
  return {
    baseEarnings: Math.round(baseEarnings * 100) / 100,
    adjustedEarnings: Math.round(adjustedEarnings * 100) / 100,
    bonus: Math.round(bonus * 100) / 100,
    bonusType: bonusType,
    rating: rating,
    multiplier: multiplier
  };
};

/**
 * Validate ride distance and duration
 * @param {number} distance - Distance in kilometers
 * @param {number} duration - Duration in minutes
 * @returns {object} Validation result
 */
export const validateRideParameters = (distance, duration) => {
  const errors = [];
  
  if (distance < DISTANCE_CONSTANTS.MIN_RIDE_DISTANCE) {
    errors.push(`Minimum ride distance is ${DISTANCE_CONSTANTS.MIN_RIDE_DISTANCE} km`);
  }
  
  if (distance > DISTANCE_CONSTANTS.MAX_RIDE_DISTANCE) {
    errors.push(`Maximum ride distance is ${DISTANCE_CONSTANTS.MAX_RIDE_DISTANCE} km`);
  }
  
  if (duration > 480) { // 8 hours
    errors.push('Ride duration cannot exceed 8 hours');
  }
  
  return {
    isValid: errors.length === 0,
    errors: errors
  };
};

/**
 * Calculate total earnings for a time period
 * @param {Array} rides - Array of completed rides
 * @param {Date} startDate - Start date of period
 * @param {Date} endDate - End date of period
 * @returns {object} Earnings summary
 */
export const calculatePeriodEarnings = (rides, startDate, endDate) => {
  const periodRides = rides.filter(ride => {
    const rideDate = new Date(ride.createdAt);
    return rideDate >= startDate && 
           rideDate <= endDate && 
           ride.status === 'completed';
  });
  
  const totalFare = periodRides.reduce((sum, ride) => sum + (ride.fare || 0), 0);
  const totalCommission = totalFare * PRICING_CONSTANTS.DRIVER_COMMISSION_RATE;
  const netEarnings = totalFare - totalCommission;
  
  return {
    rideCount: periodRides.length,
    totalFare: Math.round(totalFare * 100) / 100,
    totalCommission: Math.round(totalCommission * 100) / 100,
    netEarnings: Math.round(netEarnings * 100) / 100,
    averageRideValue: periodRides.length > 0 ? 
      Math.round((totalFare / periodRides.length) * 100) / 100 : 0,
    period: {
      start: startDate,
      end: endDate,
      days: Math.ceil((endDate - startDate) / TIME_CONSTANTS.DAY)
    }
  };
};

export default {
  calculateFare,
  calculateEstimatedDuration,
  calculateDriverEarnings,
  calculateSurgeMultiplier,
  calculateDistance,
  calculateETA,
  formatDuration,
  formatCurrency,
  calculateCancellationFee,
  calculateRatingBonus,
  validateRideParameters,
  calculatePeriodEarnings
};