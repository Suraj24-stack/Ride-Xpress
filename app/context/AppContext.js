'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { saveToStorage, getFromStorage, removeFromStorage } from '../lib/storage';


const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

// Mock initial data
const initialUsers = [
  { 
    id: 1, 
    email: 'user@example.com', 
    password: 'password', 
    name: 'John Doe', 
    phone: '+1234567890', 
    type: 'user',
    avatar: null,
    createdAt: new Date(),
    preferences: {
      notifications: true,
      darkMode: false
    }
  },
  { 
    id: 2, 
    email: 'driver@example.com', 
    password: 'password', 
    name: 'Mike Wilson', 
    phone: '+1234567891', 
    type: 'rider', 
    vehicleType: 'Sedan', 
    vehicleNumber: 'ABC-123', 
    rating: 4.8, 
    isAvailable: true, 
    earnings: 1250.75,
    totalTrips: 150,
    joinedDate: new Date('2023-01-15'),
    documents: {
      license: 'verified',
      insurance: 'verified',
      registration: 'verified'
    }
  },
  { 
    id: 3, 
    email: 'admin@example.com', 
    password: 'password', 
    name: 'Admin User', 
    phone: '+1234567892', 
    type: 'admin',
    permissions: ['all']
  }
];

const vehicleTypes = {
  economy: {
    id: 1,
    type: 'economy',
    name: 'Economy',
    baseFare: 80,      // Changed from 5 to 80 NPR
    perKm: 15,         // Changed from 1.2 to 15 NPR  
    icon: '🚗',
    description: 'Affordable rides for everyday travel',
    capacity: 4,
    features: ['AC', 'Music'],
    eta: '3-8 min'
  },
  comfort: {
    id: 2,
    type: 'comfort', 
    name: 'Comfort',
    baseFare: 120,     // Changed from 8 to 120 NPR
    perKm: 20,         // Changed from 1.5 to 20 NPR
    icon: '🚙',
    description: 'Comfortable sedans for a smooth ride',
    capacity: 4,
    features: ['AC', 'Music', 'WiFi'],
    eta: '2-6 min'
  },
  premium: {
    id: 3,
    type: 'premium',
    name: 'Premium',
    baseFare: 200,     // Changed from 15 to 200 NPR
    perKm: 35,         // Changed from 2.5 to 35 NPR
    icon: '🚘',
    description: 'Luxury vehicles for special occasions',
    capacity: 4,
    features: ['AC', 'Music', 'WiFi', 'Luxury Interior'],
    eta: '2-5 min'
  }
};

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(initialUsers);
  const [rides, setRides] = useState([]);
  const [savedLocations, setSavedLocations] = useState([]);
  const [currentRide, setCurrentRide] = useState(null);
  const [activeDrivers, setActiveDrivers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load data from localStorage on component mount
  useEffect(() => {
    const loadStoredData = () => {
      try {
        const storedUser = getFromStorage('currentUser');
        const storedUsers = getFromStorage('users');
        const storedRides = getFromStorage('rides');
        const storedLocations = getFromStorage('savedLocations');
        const storedCurrentRide = getFromStorage('currentRide');

        if (storedUser) setCurrentUser(storedUser);
        if (storedUsers) setUsers(storedUsers);
        if (storedRides) setRides(storedRides);
        if (storedLocations) setSavedLocations(storedLocations);
        if (storedCurrentRide) setCurrentRide(storedCurrentRide);

        // Initialize active drivers
        const drivers = (storedUsers || initialUsers).filter(u => u.type === 'rider');
        const mockActiveDrivers = drivers.map(driver => ({
          ...driver,
          lat: 23.8103 + (Math.random() - 0.5) * 0.1,
          lng: 90.4125 + (Math.random() - 0.5) * 0.1,
          isOnline: true,
          lastSeen: new Date()
        }));
        setActiveDrivers(mockActiveDrivers);
      } catch (error) {
        console.error('Error loading data from storage:', error);
        setError('Failed to load saved data');
      }
    };

    loadStoredData();
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (currentUser) {
      saveToStorage('currentUser', currentUser);
    }
  }, [currentUser]);

  useEffect(() => {
    saveToStorage('users', users);
  }, [users]);

  useEffect(() => {
    saveToStorage('rides', rides);
  }, [rides]);

  useEffect(() => {
    saveToStorage('savedLocations', savedLocations);
  }, [savedLocations]);

  useEffect(() => {
    if (currentRide) {
      saveToStorage('currentRide', currentRide);
    }
  }, [currentRide]);

  // Authentication methods
  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        const userWithoutPassword = { ...user };
        delete userWithoutPassword.password;
        setCurrentUser(userWithoutPassword);
        return { success: true, user: userWithoutPassword };
      }
      
      setError('Invalid credentials');
      return { success: false, error: 'Invalid credentials' };
    } catch (error) {
      setError('Login failed');
      return { success: false, error: 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      
      // Check if user already exists
      const existingUser = users.find(u => u.email === userData.email);
      if (existingUser) {
        setError('User already exists');
        return { success: false, error: 'User already exists' };
      }

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser = {
        id: Date.now(),
        ...userData,
        type: userData.type || 'user',
        createdAt: new Date(),
        rating: userData.type === 'rider' ? 5.0 : undefined,
        earnings: userData.type === 'rider' ? 0 : undefined,
        totalTrips: userData.type === 'rider' ? 0 : undefined,
        isAvailable: userData.type === 'rider' ? true : undefined
      };
      
      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      
      const userWithoutPassword = { ...newUser };
      delete userWithoutPassword.password;
      setCurrentUser(userWithoutPassword);
      
      return { success: true, user: userWithoutPassword };
    } catch (error) {
      setError('Registration failed');
      return { success: false, error: 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentRide(null);
    removeFromStorage('currentUser');
    removeFromStorage('currentRide');
  };

  // Ride management methods
  const calculateFare = (distance, vehicleType, surgeMultiplier = 1) => {
    const vehicle = vehicleTypes.find(v => v.type === vehicleType);
    if (!vehicle) return 10;
    
    const baseFare = vehicle.baseFare * surgeMultiplier;
    const distanceFare = distance * vehicle.perKm * surgeMultiplier;
    return Math.round((baseFare + distanceFare) * 100) / 100;
  };

const bookRide = async (rideData) => {
  console.log('🔧 BookRide function called with:', rideData);
  
  try {
    setLoading(true);
    console.log('⚙️ Starting booking process...');
    
    // Check if currentUser exists
    if (!currentUser) {
      console.error('❌ No current user found');
      return { success: false, error: 'User not logged in' };
    }
    console.log('✅ Current user:', currentUser);
    
    // Calculate fare correctly with all required parameters
    let fareCalculation;
    console.log('💰 Calculating fare with:', {
      distance: rideData.distance,
      time: rideData.estimatedDuration,
      vehicleType: rideData.vehicleType
    });
    
    try {
      // Import calculateFare if not already imported
      if (typeof calculateFare !== 'function') {
        console.error('❌ calculateFare function not available');
        fareCalculation = {
          totalFare: rideData.fare || 35.00
        };
      } else {
        fareCalculation = calculateFare(
          rideData.distance, 
          rideData.estimatedDuration || 26, 
          rideData.vehicleType.toUpperCase()
        );
        console.log('✅ Fare calculated:', fareCalculation);
      }
    } catch (fareError) {
      console.error('❌ Fare calculation error:', fareError);
      // Use the fare that was already calculated in BookRide component
      fareCalculation = {
        totalFare: rideData.fare || 35.00
      };
    }
    
    console.log('🚗 Creating new ride object...');
    const newRide = {
      id: Date.now(),
      userId: currentUser.id,
      ...rideData,
      status: 'pending',
      createdAt: new Date(),
      estimatedDuration: rideData.estimatedDuration || Math.floor(Math.random() * 30) + 15,
      fare: fareCalculation.totalFare,
      fareBreakdown: fareCalculation,
      trackingId: `RX${Date.now().toString().slice(-6)}`
    };
    
    console.log('✅ New ride created:', newRide);
    
    console.log('📝 Current rides before update:', rides);
    const updatedRides = [...rides, newRide];
    console.log('📝 Updated rides:', updatedRides);
    
    setRides(updatedRides);
    setCurrentRide(newRide);
    console.log('✅ Rides updated successfully');
    
    // Simulate finding a driver after 3-5 seconds
    setTimeout(() => {
      console.log('🔍 Looking for available drivers...');
      console.log('👥 Active drivers:', activeDrivers);
      
      const availableDrivers = activeDrivers.filter(d => {
        console.log('🚗 Checking driver:', d, 'Vehicle type match:', d.vehicleType === rideData.vehicleType, 'Available:', d.isAvailable);
        return d.vehicleType === rideData.vehicleType && d.isAvailable;
      });
      
      console.log('✅ Available drivers found:', availableDrivers);
      
      if (availableDrivers.length > 0) {
        const assignedDriver = availableDrivers[Math.floor(Math.random() * availableDrivers.length)];
        console.log('👤 Assigned driver:', assignedDriver);
        updateRideStatus(newRide.id, 'accepted', assignedDriver.id);
      } else {
        console.log('⚠️ No available drivers found for:', rideData.vehicleType);
      }
    }, Math.random() * 3000 + 2000);
    
    console.log('🎉 Booking successful!');
    return { success: true, ride: newRide };
    
  } catch (error) {
    console.error('💥 BookRide error details:', error);
    console.error('💥 Error message:', error.message);
    console.error('💥 Error stack:', error.stack);
    setError('Failed to book ride: ' + error.message);
    return { success: false, error: 'Failed to book ride: ' + error.message };
  } finally {
    console.log('🏁 BookRide function ending, setting loading to false');
    setLoading(false);
  }
};

  const updateRideStatus = (rideId, status, driverId = null, additionalData = {}) => {
    const updatedRides = rides.map(ride => 
      ride.id === rideId 
        ? { 
            ...ride, 
            status, 
            driverId, 
            updatedAt: new Date(),
            ...additionalData
          }
        : ride
    );
    setRides(updatedRides);
    
    const updatedRide = updatedRides.find(r => r.id === rideId);
    if (currentRide && currentRide.id === rideId) {
      setCurrentRide(updatedRide);
    }

    // Update driver availability
    if (driverId) {
      setActiveDrivers(prevDrivers => 
        prevDrivers.map(driver => 
          driver.id === driverId 
            ? { ...driver, isAvailable: status === 'completed' || status === 'cancelled' }
            : driver
        )
      );
    }
  };

  const cancelRide = (rideId, reason = '') => {
    updateRideStatus(rideId, 'cancelled', null, { cancellationReason: reason });
  };

  // Location management
  const addSavedLocation = (location) => {
    const newLocation = {
      id: Date.now(),
      userId: currentUser.id,
      ...location,
      createdAt: new Date()
    };
    setSavedLocations(prev => [...prev, newLocation]);
    return newLocation;
  };

  const removeSavedLocation = (locationId) => {
    setSavedLocations(prev => prev.filter(loc => loc.id !== locationId));
  };

  const updateUserProfile = (userData) => {
    const updatedUser = { ...currentUser, ...userData };
    setCurrentUser(updatedUser);
    
    const updatedUsers = users.map(user => 
      user.id === currentUser.id ? { ...user, ...userData } : user
    );
    setUsers(updatedUsers);
  };

  // Driver specific methods
  const updateDriverAvailability = (driverId, isAvailable) => {
    setActiveDrivers(prev => 
      prev.map(driver => 
        driver.id === driverId 
          ? { ...driver, isAvailable, lastSeen: new Date() }
          : driver
      )
    );
    
    setUsers(prev => 
      prev.map(user => 
        user.id === driverId 
          ? { ...user, isAvailable }
          : user
      )
    );
  };

  // Admin methods
  const updateFareRates = (newRates) => {
    // In a real app, this would update the database
    console.log('Updating fare rates:', newRates);
  };

  const suspendUser = (userId, reason = '') => {
    setUsers(prev => 
      prev.map(user => 
        user.id === userId 
          ? { ...user, suspended: true, suspensionReason: reason }
          : user
      )
    );
  };

  const value = {
    // State
    currentUser,
    users,
    rides,
    savedLocations,
    currentRide,
    activeDrivers,
    vehicleTypes,
    loading,
    error,
    
    // Auth methods
    login,
    register,
    logout,
    
    // Ride methods
    bookRide,
    calculateFare,
    updateRideStatus,
    cancelRide,
    setCurrentRide,
    
    // Location methods
    addSavedLocation,
    removeSavedLocation,
    
    // User methods
    updateUserProfile,
    
    // Driver methods
    updateDriverAvailability,
    setActiveDrivers,
    
    // Admin methods
    updateFareRates,
    suspendUser,
    setUsers,
    
    // Utility methods
    setError,
    setLoading
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};