'use client';
import { useState } from 'react';
import { useApp } from '../../app/context/AppContext';
import { Car, Clock, User, MapPin, Menu, X, LogOut } from 'lucide-react';
import BookRide from './BookRide';
import ActiveRide from './ActiveRide';
import RideHistory from './RideHistory';
import UserProfile from './UserProfile';
import SavedLocations from './SaveLocations';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('book');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentUser, currentRide, logout } = useApp();

  const tabs = [
    { id: 'book', label: 'Book Ride', icon: Car },
    { id: 'history', label: 'History', icon: Clock },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'locations', label: 'Saved Places', icon: MapPin }
  ];

  const renderTabContent = () => {
    // If there's an active ride, show it first
    if (currentRide && ['pending', 'accepted', 'in_progress'].includes(currentRide.status)) {
      return <ActiveRide />;
    }

    switch (activeTab) {
      case 'book':
        return <BookRide />;
      case 'history':
        return <RideHistory />;
      case 'profile':
        return <UserProfile />;
      case 'locations':
        return <SavedLocations />;
      default:
        return <BookRide />;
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
          
          <h1 className="text-xl font-bold text-gray-800">RideXpress</h1>
          
          <button
            onClick={logout}
            className="p-2 text-red-600 hover:text-red-700"
          >
            <LogOut size={20} />
          </button>
        </div>

        {/* Active Ride Alert */}
        {currentRide && ['pending', 'accepted', 'in_progress'].includes(currentRide.status) && (
          <div className="bg-blue-600 text-white px-4 py-2 text-sm">
            <div className="flex items-center justify-between">
              <span>Active Ride: #{currentRide.id}</span>
              <span className="font-medium">
                {currentRide.status === 'pending' && '🔍 Finding Driver...'}
                {currentRide.status === 'accepted' && '✅ Driver Assigned'}
                {currentRide.status === 'in_progress' && '🚗 On the Way'}
              </span>
            </div>
          </div>
        )}
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-white shadow-sm min-h-screen">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                RX
              </div>
              <h1 className="text-xl font-bold text-gray-800">RideXpress</h1>
            </div>

            {/* User Info */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  {currentUser?.name?.charAt(0) || 'U'}
                </div>
                <div>
                  <h3 className="font-medium text-gray-800">{currentUser?.name}</h3>
                  <p className="text-sm text-gray-600">Rider</p>
                </div>
              </div>
            </div>

            {/* Active Ride Alert */}
            {currentRide && ['pending', 'accepted', 'in_progress'].includes(currentRide.status) && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-blue-800">Active Ride</span>
                </div>
                <p className="text-xs text-blue-600 mt-1">
                  #{currentRide.id} - {currentRide.status.replace('_', ' ').toUpperCase()}
                </p>
              </div>
            )}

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
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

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
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                      RX
                    </div>
                    <h1 className="text-xl font-bold text-gray-800">RideXpress</h1>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2 text-gray-400 hover:text-gray-600"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* User Info */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center">
                      {currentUser?.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-800">{currentUser?.name}</h3>
                      <p className="text-sm text-gray-600">Rider</p>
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
                            ? 'bg-blue-600 text-white'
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
          <div className="max-w-4xl mx-auto">
            {renderTabContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;