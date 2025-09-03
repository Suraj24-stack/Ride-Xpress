// Application Constants
export const APP_CONFIG = {
  name: 'RideXpress',
  version: '1.0.0',
  description: 'Premium Ride Booking Service',
  supportEmail: 'support@ridexpress.com',
  website: 'https://ridexpress.com'
};

// User Types
export const USER_TYPES = {
  USER: 'user',
  RIDER: 'rider', // Driver
  ADMIN: 'admin'
};

// Ride Status
export const RIDE_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

// Payment Methods
export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  WALLET: 'wallet'
};

export const PRICING_CONSTANTS = {
  PLATFORM_FEE: 1.00,
  SERVICE_TAX_RATE: 0.18, // 18%
  MINIMUM_FARE: 35.00,
  MAXIMUM_FARE: 500.00,
  SURGE_MULTIPLIER: {
    NORMAL: 1.0,
    MEDIUM: 1.2,
    HIGH: 1.5,
    VERY_HIGH: 2.0
  }
};

export const VEHICLE_TYPES = {
  ECONOMY: {
    id: 'ECONOMY',
    name: 'Economy', 
    displayName: 'Economy',
    description: 'Affordable rides for everyday travel',
    capacity: 4,
    baseFare: 5.00,
    perKm: 15,
    perMinute: 0.30,
    icon: '🚗',
    features: ['AC', 'Music'],
    eta: '3-8 min'
  },
  COMFORT: {
    id: 'COMFORT',
    name: 'Comfort',
    displayName: 'Comfort', 
    description: 'Comfortable sedans for a smooth ride',
    capacity: 4,
    baseFare: 8.00,
    perKm: 20,
    perMinute: 0.50,
    icon: '🚙',
    features: ['AC', 'Music', 'WiFi'],
    eta: '2-6 min'
  },
  PREMIUM: {
    id: 'PREMIUM',
    name: 'Premium',
    displayName: 'Premium',
    description: 'Luxury vehicles for special occasions', 
    capacity: 4,
    baseFare: 15.00,
    perKm: 35,
    perMinute: 0.80,
    icon: '🚘',
    features: ['AC', 'Music', 'WiFi'],
    eta: '2-5 min'
  }
};

// Ride Types
export const RIDE_TYPES = {
  IMMEDIATE: 'immediate',
  SCHEDULED: 'scheduled',
  SHARED: 'shared'
};

// Driver Status
export const DRIVER_STATUS = {
  ONLINE: 'online',
  OFFLINE: 'offline',
  BUSY: 'busy',
  BREAK: 'break'
};

// Document Types (for driver verification)
export const DOCUMENT_TYPES = {
  LICENSE: 'license',
  INSURANCE: 'insurance',
  REGISTRATION: 'registration',
  IDENTITY: 'identity'
};

// Document Status
export const DOCUMENT_STATUS = {
  PENDING: 'pending',
  VERIFIED: 'verified',
  REJECTED: 'rejected',
  EXPIRED: 'expired'
};

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    PROFILE: '/api/auth/profile'
  },
  RIDES: {
    CREATE: '/api/rides',
    LIST: '/api/rides',
    GET: (id) => `/api/rides/${id}`,
    UPDATE: (id) => `/api/rides/${id}`,
    CANCEL: (id) => `/api/rides/${id}/cancel`,
    RATE: (id) => `/api/rides/${id}/rate`
  },
  DRIVERS: {
    LIST: '/api/drivers',
    AVAILABILITY: '/api/drivers/availability',
    EARNINGS: '/api/drivers/earnings'
  },
  ADMIN: {
    DASHBOARD: '/api/admin/dashboard',
    USERS: '/api/admin/users',
    DRIVERS: '/api/admin/drivers',
    RIDES: '/api/admin/rides',
    REPORTS: '/api/admin/reports'
  }
};

// Form Validation Rules
export const VALIDATION_RULES = {
  NAME: {
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-Z\s]+$/
  },
  EMAIL: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  PHONE: {
    pattern: /^\+?[\d\s\-\(\)]+$/,
    minLength: 10,
    maxLength: 15
  },
  PASSWORD: {
    minLength: 6,
    maxLength: 128,
    requireUppercase: false,
    requireLowercase: false,
    requireNumbers: false,
    requireSpecialChars: false
  },
  VEHICLE_NUMBER: {
    minLength: 3,
    maxLength: 15,
    pattern: /^[A-Z0-9\-\s]+$/i
  }
};

// Time Constants
export const TIME_CONSTANTS = {
  MINUTE: 60 * 1000,
  HOUR: 60 * 60 * 1000,
  DAY: 24 * 60 * 60 * 1000,
  WEEK: 7 * 24 * 60 * 60 * 1000,
  MONTH: 30 * 24 * 60 * 60 * 1000
};

// Distance Constants
export const DISTANCE_CONSTANTS = {
  MIN_RIDE_DISTANCE: 0.5, // km
  MAX_RIDE_DISTANCE: 100, // km
  NEARBY_RADIUS: 5 // km
};

// Pricing Constants


// Rating Constants
export const RATING_CONSTANTS = {
  MIN_RATING: 1,
  MAX_RATING: 5,
  DEFAULT_RATING: 5,
  MINIMUM_DRIVER_RATING: 4.0,
  RATING_LABELS: {
    1: 'Poor',
    2: 'Fair',
    3: 'Good',
    4: 'Very Good',
    5: 'Excellent'
  }
};

// Map Constants
export const MAP_CONSTANTS = {
  DEFAULT_ZOOM: 15,
  DEFAULT_CENTER: {
    lat: 23.8103, // Dhaka, Bangladesh
    lng: 90.4125
  },
  MARKER_COLORS: {
    PICKUP: '#22c55e',
    DESTINATION: '#ef4444',
    DRIVER: '#3b82f6',
    USER: '#f59e0b'
  }
};

// Notification Types
export const NOTIFICATION_TYPES = {
  RIDE_REQUEST: 'ride_request',
  RIDE_ACCEPTED: 'ride_accepted',
  DRIVER_ARRIVED: 'driver_arrived',
  TRIP_STARTED: 'trip_started',
  TRIP_COMPLETED: 'trip_completed',
  TRIP_CANCELLED: 'trip_cancelled',
  PAYMENT_COMPLETED: 'payment_completed',
  RATING_RECEIVED: 'rating_received'
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection failed. Please check your internet connection.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  USER_EXISTS: 'An account with this email already exists.',
  RIDE_NOT_FOUND: 'Ride not found.',
  DRIVER_NOT_AVAILABLE: 'No drivers available in your area.',
  PAYMENT_FAILED: 'Payment processing failed. Please try again.',
  LOCATION_PERMISSION_DENIED: 'Location permission denied. Please enable location access.',
  VALIDATION_ERROR: 'Please check your input and try again.'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  RIDE_BOOKED: 'Your ride has been successfully booked!',
  RIDE_COMPLETED: 'Trip completed successfully!',
  PAYMENT_SUCCESS: 'Payment processed successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  LOCATION_SAVED: 'Location saved successfully!'
};

// Local Storage Keys
export const STORAGE_KEYS = {
  USER: 'currentUser',
  RIDES: 'rides',
  SAVED_LOCATIONS: 'savedLocations',
  PREFERENCES: 'userPreferences',
  DRIVER_STATUS: 'driverStatus',
  THEME: 'appTheme'
};

// calculateFare.js - Fixed Fare Calculation Function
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

// Theme Constants
export const THEME = {
  COLORS: {
    PRIMARY: '#3b82f6',
    SECONDARY: '#22c55e',
    ACCENT: '#f59e0b',
    ERROR: '#ef4444',
    WARNING: '#f59e0b',
    SUCCESS: '#22c55e',
    INFO: '#3b82f6'
  },
  BREAKPOINTS: {
    SM: '640px',
    MD: '768px',
    LG: '1024px',
    XL: '1280px',
    '2XL': '1536px'
  }
};

// Feature Flags
export const FEATURES = {
  ENABLE_SCHEDULING: true,
  ENABLE_SHARED_RIDES: false,
  ENABLE_REAL_TIME_TRACKING: true,
  ENABLE_IN_APP_CHAT: false,
  ENABLE_MULTI_STOP: false,
  ENABLE_RIDE_SHARING: false,
  ENABLE_CORPORATE_ACCOUNTS: false,
  ENABLE_LOYALTY_PROGRAM: false
};

// Business Rules
export const BUSINESS_RULES = {
  MAX_RIDES_PER_DAY: 20,
  MAX_CANCELLATIONS_PER_WEEK: 3,
  DRIVER_BREAK_DURATION_HOURS: 8,
  RIDE_TIMEOUT_MINUTES: 5,
  WAITING_TIME_MINUTES: 5,
  AUTO_CANCEL_MINUTES: 10
};

export default {
  APP_CONFIG,
  USER_TYPES,
  RIDE_STATUS,
  PAYMENT_METHODS,
  VEHICLE_TYPES,
  RIDE_TYPES,
  DRIVER_STATUS,
  DOCUMENT_TYPES,
  DOCUMENT_STATUS,
  API_ENDPOINTS,
  VALIDATION_RULES,
  TIME_CONSTANTS,
  DISTANCE_CONSTANTS,
  PRICING_CONSTANTS,
  RATING_CONSTANTS,
  MAP_CONSTANTS,
  NOTIFICATION_TYPES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  STORAGE_KEYS,
  THEME,
  FEATURES,
  BUSINESS_RULES
};