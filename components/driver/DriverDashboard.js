'use client';
import { useState, useEffect } from 'react';
import { useApp } from '../../app/context/AppContext';
import { 
  Car, 
  DollarSign, 
  User, 
  ToggleLeft, 
  ToggleRight,
  Menu,
  X,
  LogOut,
  Clock,
  MapPin,
  Phone
} from 'lucide-react';
import RideRequests from './RideRequests';
import DriverEarnings from './DriverEarnings';
import DriverProfile from './DriverProfile';

const DriverDashboard = () => {
  const [activeTab, setActiveTab] = useState('requests');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const { currentUser, logout, updateDriverAvailability } = useApp();

  // Update driver availability when online status changes
  useEffect(() => {
    if (currentUser) {
      updateDriverAvailability(currentUser.id, isOnline);
    }
  }, [isOnline, currentUser, updateDriverAvailability]);

  const tabs = [
    { id: 'requests', label: 'Ride Requests', icon: Car },
    { id: 'earnings', label: 'Earnings', icon: DollarSign },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'requests':
        return <RideRequests isOnline={isOnline} />;
      case 'earnings':
        return <DriverEarnings />;
      case 'profile':
        return <DriverProfile />;
      default:
        return <RideRequests isOnline={isOnline} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <header className="lg:hidden bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-gray-600 hover:text-gray-800"
          >
            <Menu size={24} />
          </button>
          
          <h1 className="text-xl font-bold text-gray-800">RideXpress Driver</h1>
          
          {/* Online/Offline Toggle */}
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              isOnline 
                ? 'bg-green-100 text-green-800' 
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {isOnline ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
            <span>{isOnline ? 'Online' : 'Offline'}</span>
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-white shadow-sm min-h-screen">
          <div className="p-6">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                RX
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">RideXpress</h1>
                <p className="text-xs text-gray-600">Driver Portal</p>
              </div>
            </div>

            {/* Driver Status Card */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-lg font-bold">
                    {currentUser?.name?.charAt(0) || 'D'}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">{currentUser?.name}</h3>
                    <p className="text-sm text-gray-600">Driver</p>
                  </div>
                </div>
              </div>

              {/* Online/Offline Toggle */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Status:</span>
                <button
                  onClick={() => setIsOnline(!isOnline)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                    isOnline 
                      ? 'bg-green-600 text-white hover:bg-green-700' 
                      : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                  }`}
                >
                  {isOnline ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                  <span>{isOnline ? 'Online' : 'Offline'}</span>
                </button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-green-200">
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-800">{currentUser?.totalTrips || 0}</p>
                  <p className="text-xs text-gray-600">Trips</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-green-600">
                    ${(currentUser?.earnings || 0).toFixed(0)}
                  </p>
                  <p className="text-xs text-gray-600">Earned</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors text-left ${
                      isActive
                        ? 'bg-green-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Vehicle Info */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Car className="text-gray-600" size={16} />
                <span className="text-sm font-medium text-gray-700">Vehicle</span>
              </div>
              <p className="text-sm text-gray-800 font-medium">
                {currentUser?.vehicleType} - {currentUser?.vehicleNumber}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Rating: ⭐ {currentUser?.rating || '5.0'}
              </p>
            </div>

            {/* Emergency Contact */}
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Phone className="text-red-600" size={16} />
                <span className="text-sm font-medium text-red-700">Emergency</span>
              </div>
              <button className="text-sm text-red-600 hover:text-red-700 font-medium">
                Call Support: +1-800-RIDE-911
              </button>
            </div>

            {/* Logout Button */}
            <div className="absolute bottom-6 left-6 right-6">
              <button
                onClick={logout}
                className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-xl">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                      RX
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-gray-800">RideXpress</h1>
                      <p className="text-xs text-gray-600">Driver Portal</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2 text-gray-400 hover:text-gray-600"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Driver Info */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-lg font-bold">
                      {currentUser?.name?.charAt(0) || 'D'}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-800">{currentUser?.name}</h3>
                      <p className="text-sm text-gray-600">Driver</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-800">{currentUser?.totalTrips || 0}</p>
                      <p className="text-xs text-gray-600">Trips</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-green-600">
                        ${(currentUser?.earnings || 0).toFixed(0)}
                      </p>
                      <p className="text-xs text-gray-600">Earned</p>
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <nav className="space-y-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors text-left ${
                          isActive
                            ? 'bg-green-600 text-white'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <Icon size={20} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 lg:p-6 p-4">
          <div className="max-w-6xl mx-auto">
            {/* Status Alert */}
            {!isOnline && (
              <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <Clock className="text-yellow-600" size={20} />
                  <div>
                    <h3 className="font-medium text-yellow-800">You're Currently Offline</h3>
                    <p className="text-sm text-yellow-700">
                      Turn online to start receiving ride requests and earn money
                    </p>
                  </div>
                  <button
                    onClick={() => setIsOnline(true)}
                    className="ml-auto btn-primary text-sm px-4 py-2"
                  >
                    Go Online
                  </button>
                </div>
              </div>
            )}

            {/* Tab Content */}
            {renderTabContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DriverDashboard;