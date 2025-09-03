'use client';
import { useState } from 'react';
import { useApp } from '../../app/context/AppContext';
import { 
  BarChart3, 
  Users, 
  Car, 
  DollarSign, 
  AlertCircle,
  Menu,
  X,
  LogOut,
  Shield
} from 'lucide-react';
import AdminOverview from './AdminOverview';
import ManageRiders from './ManageRiders';
import ManageVehicles from './ManageVehicles';
import FareRates from './FareRates';
import AdminReports from './AdminReports';
import HandleDisputes from './HandleDisputes';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentUser, logout, users, rides } = useApp();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'riders', label: 'Manage Riders', icon: Users },
    { id: 'vehicles', label: 'Manage Vehicles', icon: Car },
    { id: 'fares', label: 'Fare Rates', icon: DollarSign },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'disputes', label: 'Disputes', icon: AlertCircle }
  ];

  // Quick stats for sidebar
  const quickStats = {
    totalUsers: users.filter(u => u.type === 'user').length,
    totalDrivers: users.filter(u => u.type === 'rider').length,
    activeRides: rides.filter(r => ['pending', 'accepted', 'in_progress'].includes(r.status)).length,
    pendingDisputes: 2 // Mock data
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <AdminOverview />;
      case 'riders':
        return <ManageRiders />;
      case 'vehicles':
        return <ManageVehicles />;
      case 'fares':
        return <FareRates />;
      case 'reports':
        return <AdminReports />;
      case 'disputes':
        return <HandleDisputes />;
      default:
        return <AdminOverview />;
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
          
          <h1 className="text-xl font-bold text-gray-800">RideXpress Admin</h1>
          
          <button
            onClick={logout}
            className="p-2 text-red-600 hover:text-red-700"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-white shadow-sm min-h-screen">
          <div className="p-6">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                RX
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">RideXpress</h1>
                <p className="text-xs text-gray-600">Admin Panel</p>
              </div>
            </div>

            {/* Admin Info */}
            <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-lg font-bold">
                  {currentUser?.name?.charAt(0) || 'A'}
                </div>
                <div>
                  <h3 className="font-medium text-gray-800">{currentUser?.name}</h3>
                  <p className="text-sm text-gray-600 flex items-center space-x-1">
                    <Shield size={12} />
                    <span>Administrator</span>
                  </p>
                </div>
              </div>

              {/* Quick Stats in Sidebar */}
              <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-red-200">
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-800">{quickStats.totalUsers}</p>
                  <p className="text-xs text-gray-600">Users</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-800">{quickStats.totalDrivers}</p>
                  <p className="text-xs text-gray-600">Drivers</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-blue-600">{quickStats.activeRides}</p>
                  <p className="text-xs text-gray-600">Active</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-yellow-600">{quickStats.pendingDisputes}</p>
                  <p className="text-xs text-gray-600">Disputes</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                const hasAlert = tab.id === 'disputes' && quickStats.pendingDisputes > 0;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors text-left ${
                      isActive
                        ? 'bg-red-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon size={20} />
                      <span>{tab.label}</span>
                    </div>
                    {hasAlert && (
                      <div className="w-5 h-5 bg-yellow-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {quickStats.pendingDisputes}
                      </div>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* System Status */}
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-green-800">System Status</span>
              </div>
              <p className="text-xs text-green-700">All systems operational</p>
              <div className="mt-2 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-green-600">Server:</span>
                  <span className="text-green-800">99.9% uptime</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-green-600">Database:</span>
                  <span className="text-green-800">Healthy</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-4 space-y-2">
              <button className="w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                📧 Send System Announcement
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
                📊 Generate Monthly Report
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-orange-600 hover:bg-orange-50 rounded-lg transition-colors">
                🔧 System Maintenance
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
                    <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                      RX
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-gray-800">RideXpress</h1>
                      <p className="text-xs text-gray-600">Admin Panel</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2 text-gray-400 hover:text-gray-600"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Admin Info */}
                <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-lg font-bold">
                      {currentUser?.name?.charAt(0) || 'A'}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-800">{currentUser?.name}</h3>
                      <p className="text-sm text-gray-600 flex items-center space-x-1">
                        <Shield size={12} />
                        <span>Administrator</span>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-800">{quickStats.totalUsers}</p>
                      <p className="text-xs text-gray-600">Users</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-800">{quickStats.totalDrivers}</p>
                      <p className="text-xs text-gray-600">Drivers</p>
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <nav className="space-y-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    const hasAlert = tab.id === 'disputes' && quickStats.pendingDisputes > 0;
                    
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors text-left ${
                          isActive
                            ? 'bg-red-600 text-white'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon size={20} />
                          <span>{tab.label}</span>
                        </div>
                        {hasAlert && (
                          <div className="w-5 h-5 bg-yellow-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                            {quickStats.pendingDisputes}
                          </div>
                        )}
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
          <div className="max-w-7xl mx-auto">
            {renderTabContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;