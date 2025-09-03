import { VALIDATION_RULES } from './constants';

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {object} Validation result
 */
export const validateEmail = (email) => {
  const errors = [];
  
  if (!email || email.trim() === '') {
    errors.push('Email is required');
  } else if (!VALIDATION_RULES.EMAIL.pattern.test(email)) {
    errors.push('Please enter a valid email address');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} Validation result with strength score
 */
export const validatePassword = (password) => {
  const errors = [];
  const rules = VALIDATION_RULES.PASSWORD;
  let strength = 0;
  
  if (!password || password.length === 0) {
    errors.push('Password is required');
    return { isValid: false, errors, strength: 0 };
  }
  
  if (password.length < rules.minLength) {
    errors.push(`Password must be at least ${rules.minLength} characters long`);
  } else {
    strength += 1;
  }
  
  if (password.length > rules.maxLength) {
    errors.push(`Password must not exceed ${rules.maxLength} characters`);
  }
  
  // Check for uppercase letters
  if (/[A-Z]/.test(password)) {
    strength += 1;
  }
  
  // Check for lowercase letters
  if (/[a-z]/.test(password)) {
    strength += 1;
  }
  
  // Check for numbers
  if (/\d/.test(password)) {
    strength += 1;
  }
  
  // Check for special characters
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    strength += 1;
  }
  
  const strengthLabels = {
    0: 'Very Weak',
    1: 'Weak', 
    2: 'Fair',
    3: 'Good',
    4: 'Strong',
    5: 'Very Strong'
  };
  
  return {
    isValid: errors.length === 0,
    errors,
    strength,
    strengthLabel: strengthLabels[strength],
    suggestions: generatePasswordSuggestions(password)
  };
};

/**
 * Generate password improvement suggestions
 * @param {string} password - Password to analyze
 * @returns {Array} Array of suggestions
 */
const generatePasswordSuggestions = (password) => {
  const suggestions = [];
  
  if (!/[A-Z]/.test(password)) {
    suggestions.push('Add uppercase letters');
  }
  
  if (!/[a-z]/.test(password)) {
    suggestions.push('Add lowercase letters');
  }
  
  if (!/\d/.test(password)) {
    suggestions.push('Add numbers');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    suggestions.push('Add special characters');
  }
  
  if (password.length < 8) {
    suggestions.push('Use at least 8 characters');
  }
  
  return suggestions;
};

/**
 * Validate phone number
 * @param {string} phone - Phone number to validate
 * @returns {object} Validation result
 */
export const validatePhone = (phone) => {
  const errors = [];
  const rules = VALIDATION_RULES.PHONE;
  
  if (!phone || phone.trim() === '') {
    errors.push('Phone number is required');
  } else {
    const cleanPhone = phone.replace(/\s/g, '');
    
    if (cleanPhone.length < rules.minLength) {
      errors.push(`Phone number must be at least ${rules.minLength} digits`);
    } else if (cleanPhone.length > rules.maxLength) {
      errors.push(`Phone number must not exceed ${rules.maxLength} digits`);
    } else if (!rules.pattern.test(phone)) {
      errors.push('Please enter a valid phone number');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate name (first name, last name, full name)
 * @param {string} name - Name to validate
 * @param {string} fieldName - Field name for error messages
 * @returns {object} Validation result
 */
export const validateName = (name, fieldName = 'Name') => {
  const errors = [];
  const rules = VALIDATION_RULES.NAME;
  
  if (!name || name.trim() === '') {
    errors.push(`${fieldName} is required`);
  } else {
    const trimmedName = name.trim();
    
    if (trimmedName.length < rules.minLength) {
      errors.push(`${fieldName} must be at least ${rules.minLength} characters long`);
    } else if (trimmedName.length > rules.maxLength) {
      errors.push(`${fieldName} must not exceed ${rules.maxLength} characters`);
    } else if (!rules.pattern.test(trimmedName)) {
      errors.push(`${fieldName} can only contain letters and spaces`);
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate vehicle number/registration
 * @param {string} vehicleNumber - Vehicle number to validate
 * @returns {object} Validation result
 */
export const validateVehicleNumber = (vehicleNumber) => {
  const errors = [];
  const rules = VALIDATION_RULES.VEHICLE_NUMBER;
  
  if (!vehicleNumber || vehicleNumber.trim() === '') {
    errors.push('Vehicle number is required');
  } else {
    const trimmed = vehicleNumber.trim().toUpperCase();
    
    if (trimmed.length < rules.minLength) {
      errors.push(`Vehicle number must be at least ${rules.minLength} characters long`);
    } else if (trimmed.length > rules.maxLength) {
      errors.push(`Vehicle number must not exceed ${rules.maxLength} characters`);
    } else if (!rules.pattern.test(trimmed)) {
      errors.push('Vehicle number can only contain letters, numbers, hyphens, and spaces');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate registration form data
 * @param {object} formData - Registration form data
 * @returns {object} Validation result for all fields
 */
export const validateRegistrationForm = (formData) => {
  const fieldValidations = {
    name: validateName(formData.name, 'Full Name'),
    email: validateEmail(formData.email),
    phone: validatePhone(formData.phone),
    password: validatePassword(formData.password),
    confirmPassword: validatePasswordConfirmation(formData.password, formData.confirmPassword)
  };
  
  // Add vehicle-specific validations for drivers
  if (formData.type === 'rider') {
    fieldValidations.vehicleNumber = validateVehicleNumber(formData.vehicleNumber);
    fieldValidations.vehicleType = validateRequired(formData.vehicleType, 'Vehicle Type');
  }
  
  // Check terms agreement
  fieldValidations.agreeToTerms = validateRequired(formData.agreeToTerms, 'Terms Agreement');
  
  // Overall validation
  const allErrors = Object.values(fieldValidations)
    .flatMap(validation => validation.errors);
  
  const isFormValid = allErrors.length === 0;
  
  return {
    isValid: isFormValid,
    errors: allErrors,
    fieldValidations
  };
};

/**
 * Validate password confirmation
 * @param {string} password - Original password
 * @param {string} confirmPassword - Password confirmation
 * @returns {object} Validation result
 */
export const validatePasswordConfirmation = (password, confirmPassword) => {
  const errors = [];
  
  if (!confirmPassword || confirmPassword === '') {
    errors.push('Please confirm your password');
  } else if (password !== confirmPassword) {
    errors.push('Passwords do not match');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate required field
 * @param {any} value - Value to validate
 * @param {string} fieldName - Field name for error message
 * @returns {object} Validation result
 */
export const validateRequired = (value, fieldName = 'Field') => {
  const errors = [];
  
  if (value === null || value === undefined || 
      (typeof value === 'string' && value.trim() === '') ||
      (typeof value === 'boolean' && !value)) {
    errors.push(`${fieldName} is required`);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate ride booking form
 * @param {object} rideData - Ride booking data
 * @returns {object} Validation result
 */
export const validateRideBooking = (rideData) => {
  const fieldValidations = {
    pickup: validateRequired(rideData.pickup, 'Pickup location'),
    destination: validateRequired(rideData.destination, 'Destination'),
    vehicleType: validateRequired(rideData.vehicleType, 'Vehicle type'),
    paymentMethod: validateRequired(rideData.paymentMethod, 'Payment method')
  };
  
  // Validate scheduled rides
  if (rideData.rideType === 'scheduled') {
    fieldValidations.scheduledTime = validateScheduledTime(rideData.scheduledTime);
  }
  
  // Check if pickup and destination are different
  if (rideData.pickup && rideData.destination && 
      rideData.pickup.toLowerCase().trim() === rideData.destination.toLowerCase().trim()) {
    fieldValidations.destination = {
      isValid: false,
      errors: ['Destination must be different from pickup location']
    };
  }
  
  const allErrors = Object.values(fieldValidations)
    .flatMap(validation => validation.errors);
  
  return {
    isValid: allErrors.length === 0,
    errors: allErrors,
    fieldValidations
  };
};

/**
 * Validate scheduled time
 * @param {string} scheduledTime - Scheduled time string
 * @returns {object} Validation result
 */
export const validateScheduledTime = (scheduledTime) => {
  const errors = [];
  
  if (!scheduledTime) {
    errors.push('Scheduled time is required');
  } else {
    const scheduleDate = new Date(scheduledTime);
    const now = new Date();
    const maxScheduleDate = new Date(now.getTime() + (7 * 24 * 60 * 60 * 1000)); // 7 days from now
    
    if (isNaN(scheduleDate.getTime())) {
      errors.push('Invalid date/time format');
    } else if (scheduleDate <= now) {
      errors.push('Scheduled time must be in the future');
    } else if (scheduleDate > maxScheduleDate) {
      errors.push('Cannot schedule rides more than 7 days in advance');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate location data
 * @param {object} location - Location object with name and address
 * @returns {object} Validation result
 */
export const validateLocation = (location) => {
  const fieldValidations = {
    name: validateRequired(location.name, 'Location name'),
    address: validateRequired(location.address, 'Address')
  };
  
  // Validate name length and format
  if (location.name && (location.name.length < 2 || location.name.length > 50)) {
    fieldValidations.name = {
      isValid: false,
      errors: ['Location name must be between 2 and 50 characters']
    };
  }
  
  // Validate address length
  if (location.address && (location.address.length < 10 || location.address.length > 200)) {
    fieldValidations.address = {
      isValid: false,
      errors: ['Address must be between 10 and 200 characters']
    };
  }
  
  const allErrors = Object.values(fieldValidations)
    .flatMap(validation => validation.errors);
  
  return {
    isValid: allErrors.length === 0,
    errors: allErrors,
    fieldValidations
  };
};

/**
 * Validate rating (1-5 scale)
 * @param {number} rating - Rating value
 * @returns {object} Validation result
 */
export const validateRating = (rating) => {
  const errors = [];
  
  if (rating === null || rating === undefined) {
    errors.push('Rating is required');
  } else if (typeof rating !== 'number' || isNaN(rating)) {
    errors.push('Rating must be a number');
  } else if (rating < 1 || rating > 5) {
    errors.push('Rating must be between 1 and 5');
  } else if (!Number.isInteger(rating)) {
    errors.push('Rating must be a whole number');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Sanitize input string to prevent XSS
 * @param {string} input - Input string to sanitize
 * @returns {string} Sanitized string
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

/**
 * Validate and sanitize form data
 * @param {object} formData - Form data object
 * @param {Array} stringFields - Array of field names that should be sanitized
 * @returns {object} Sanitized form data
 */
export const sanitizeFormData = (formData, stringFields = []) => {
  const sanitized = { ...formData };
  
  stringFields.forEach(field => {
    if (sanitized[field] && typeof sanitized[field] === 'string') {
      sanitized[field] = sanitizeInput(sanitized[field].trim());
    }
  });
  
  return sanitized;
};

/**
 * Validate file upload
 * @param {File} file - File object to validate
 * @param {object} options - Validation options
 * @returns {object} Validation result
 */
export const validateFileUpload = (file, options = {}) => {
  const {
    maxSize = 5 * 1024 * 1024, // 5MB default
    allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'],
    required = false
  } = options;
  
  const errors = [];
  
  if (!file && required) {
    errors.push('File is required');
  } else if (file) {
    if (file.size > maxSize) {
      errors.push(`File size must be less than ${Math.round(maxSize / 1024 / 1024)}MB`);
    }
    
    if (!allowedTypes.includes(file.type)) {
      errors.push(`File type must be one of: ${allowedTypes.join(', ')}`);
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export default {
  validateEmail,
  validatePassword,
  validatePhone,
  validateName,
  validateVehicleNumber,
  validateRegistrationForm,
  validatePasswordConfirmation,
  validateRequired,
  validateRideBooking,
  validateScheduledTime,
  validateLocation,
  validateRating,
  sanitizeInput,
  sanitizeFormData,
  validateFileUpload
};