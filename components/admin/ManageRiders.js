'use client';
import { useState, useMemo } from 'react';
import { useApp } from '../../app/context/AppContext';
import { 
  Users, 
  Search, 
  Filter, 
  Star, 
  Car,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Eye,
  Edit,
  UserX,
  UserCheck,
  FileText,
  DollarSign,
  TrendingUp,
  Shield
} from 'lucide-react';
import { formatCurrency } from '../../utils/calculation';

const ManageRiders = () => {
  const { users, rides, setUsers, updateDriverAvailability } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterVerification, setFilterVerification] = useState('all');
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [sortBy, setSortBy] = useState('newest');

  // Filter drivers
  const drivers = users.filter(u => u.type === 'rider');

  const filteredDrivers = useMemo(() => {
    let filtered = drivers;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(driver =>
        driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        driver.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        driver.vehicleNumber?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(driver => {
        if (filterStatus === 'online') return driver.isAvailable;
        if (filterStatus === 'offline') return !driver.isAvailable;
        if (filterStatus === 'suspended') return driver.suspended;
        return true;
      });
    }

    // Verification filter
    if (filterVerification !== 'all') {
      filtered = filtered.filter(driver => {
        // Mock verification status based on driver properties
        if (filterVerification === 'verified') return !driver.suspended;
        if (filterVerification === 'pending') return false; // Mock
        if (filterVerification === 'rejected') return driver.suspended;
        return true;
      });
    }

    // Sort drivers
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.joinedDate || b.createdAt) - new Date(a.joinedDate || a.createdAt);
        case 'oldest':
          return new Date(a.joinedDate || a.createdAt) - new Date(b.joinedDate || b.createdAt);
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'earnings':
          return (b.earnings || 0) - (a.earnings || 0);
        case 'trips':
          return (b.totalTrips || 0) - (a.totalTrips || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [drivers, searchTerm, filterStatus, filterVerification, sortBy]);

  // Calculate driver stats
  const getDriverStats = (driverId) => {
    const driverRides = rides.filter(r => r.driverId === driverId);
    const completedRides = driverRides.filter(r => r.status === 'completed');
    const totalEarnings = completedRides.reduce((sum, ride) => sum + ((ride.fare || 0) * 0.8), 0);
    const averageRating = completedRides.length > 0 ? 
      completedRides.reduce((sum, ride) => sum + 5, 0) / completedRides.length : 5.0;

    return {
      totalRides: driverRides.length,
      completedRides: completedRides.length,
      totalEarnings,
      averageRating: Math.min(averageRating, 5.0),
      cancellationRate: driverRides.length > 0 ? 
        ((driverRides.filter(r => r.status === 'cancelled').length / driverRides.length) * 100) : 0
    };
  };

  const handleSuspendDriver = (driverId, reason) => {
    setUsers(prev => prev.map(user => 
      user.id === driverId 
        ? { ...user, suspended: true, suspensionReason: reason, suspendedAt: new Date() }
        : user
    ));
  };

  const handleActivateDriver = (driverId) => {
    setUsers(prev => prev.map(user => 
      user.id === driverId 
        ? { ...user, suspended: false, suspensionReason: null, suspendedAt: null }
        : user
    ));
  };

  const handleToggleAvailability = (driverId, isAvailable) => {
    updateDriverAvailability(driverId, isAvailable);
  };

  const getVerificationStatus = (driver) => {
    // Mock verification logic
    if (driver.suspended) return 'rejected';
    if (driver.documents?.allVerified) return 'verified';
    return 'pending';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified': return CheckCircle;
      case 'pending': return Clock;
      case 'rejected': return XCircle;
      default: return AlertCircle;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Manage Drivers</h1>
          <p className="text-gray-600">Monitor and manage driver accounts, verification, and performance</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-800">{drivers.length}</p>
            <p className="text-sm text-gray-600">Total Drivers</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {drivers.filter(d => d.isAvailable).length}
            </p>
            <p className="text-sm text-gray-600">Online Now</p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search */}
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search drivers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input-field pl-10"
            >
              <option value="all">All Status</option>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          {/* Verification Filter */}
          <div>
            <select
              value={filterVerification}
              onChange={(e) => setFilterVerification(e.target.value)}
              className="input-field"
            >
              <option value="all">All Verification</option>
              <option value="verified">Verified</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {/* Sort */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="rating">Highest Rating</option>
              <option value="earnings">Highest Earnings</option>
              <option value="trips">Most Trips</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex justify-between items-center text-sm text-gray-600">
          <span>Showing {filteredDrivers.length} of {drivers.length} drivers</span>
          <div className="flex items-center space-x-4">
            <span>Quick Actions:</span>
            <button className="text-blue-600 hover:text-blue-700">Bulk Verify</button>
            <button className="text-green-600 hover:text-green-700">Export List</button>
          </div>
        </div>
      </div>

      {/* Drivers List */}
      <div className="space-y-4">
        {filteredDrivers.map((driver) => {
          const stats = getDriverStats(driver.id);
          const verificationStatus = getVerificationStatus(driver);
          const StatusIcon = getStatusIcon(verificationStatus);

          return (
            <div key={driver.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  {/* Driver Avatar */}
                  <div className="relative">
                    <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                      {driver.name.charAt(0)}
                    </div>
                    {driver.isAvailable && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>

                  {/* Driver Info */}
                  <div>
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-semibold text-gray-800">{driver.name}</h3>
                      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${getStatusColor(verificationStatus)}`}>
                        <StatusIcon size={12} />
                        <span className="capitalize">{verificationStatus}</span>
                      </div>
                      {driver.suspended && (
                        <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                          Suspended
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                      <span className="flex items-center space-x-1">
                        <Mail size={14} />
                        <span>{driver.email}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Phone size={14} />
                        <span>{driver.phone}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Car size={14} />
                        <span>{driver.vehicleType} - {driver.vehicleNumber}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Driver Status */}
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className={`w-2 h-2 rounded-full ${driver.isAvailable ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                    <span className={`text-sm font-medium ${driver.isAvailable ? 'text-green-600' : 'text-gray-600'}`}>
                      {driver.isAvailable ? 'Online' : 'Offline'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-500 fill-current" size={16} />
                    <span className="font-medium">{driver.rating || '5.0'}</span>
                    <span className="text-gray-500">({stats.completedRides} rides)</span>
                  </div>
                </div>
              </div>

              {/* Driver Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-lg font-bold text-gray-800">{stats.totalRides}</p>
                  <p className="text-xs text-gray-600">Total Trips</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-lg font-bold text-green-600">{formatCurrency(stats.totalEarnings)}</p>
                  <p className="text-xs text-gray-600">Total Earned</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-lg font-bold text-blue-600">{stats.averageRating.toFixed(1)}/5</p>
                  <p className="text-xs text-gray-600">Avg Rating</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-lg font-bold text-purple-600">{stats.cancellationRate.toFixed(1)}%</p>
                  <p className="text-xs text-gray-600">Cancel Rate</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setSelectedDriver(driver)}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm"
                  >
                    <Eye size={16} />
                    <span>View Details</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-700 text-sm">
                    <FileText size={16} />
                    <span>Documents</span>
                  </button>
                  <button className="flex items-center space-x-2 text-green-600 hover:text-green-700 text-sm">
                    <DollarSign size={16} />
                    <span>Earnings</span>
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  {/* Availability Toggle */}
                  <label className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Available:</span>
                    <input
                      type="checkbox"
                      checked={driver.isAvailable || false}
                      onChange={(e) => handleToggleAvailability(driver.id, e.target.checked)}
                      className="rounded"
                      disabled={driver.suspended}
                    />
                  </label>

                  {/* Suspend/Activate */}
                  {driver.suspended ? (
                    <button
                      onClick={() => handleActivateDriver(driver.id)}
                      className="flex items-center space-x-1 px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                    >
                      <UserCheck size={14} />
                      <span>Activate</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSuspendDriver(driver.id, 'Manual suspension by admin')}
                      className="flex items-center space-x-1 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                    >
                      <UserX size={14} />
                      <span>Suspend</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Suspension Info */}
              {driver.suspended && driver.suspensionReason && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
                  <p className="text-sm text-red-800">
                    <strong>Suspended:</strong> {driver.suspensionReason}
                  </p>
                  {driver.suspendedAt && (
                    <p className="text-xs text-red-600 mt-1">
                      Since: {new Date(driver.suspendedAt).toLocaleString()}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* No Results */}
      {filteredDrivers.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <Users className="mx-auto mb-4 text-gray-300" size={48} />
          <h3 className="text-lg font-medium text-gray-800 mb-2">No drivers found</h3>
          <p className="text-gray-600">
            {searchTerm || filterStatus !== 'all' || filterVerification !== 'all'
              ? 'Try adjusting your search or filters'
              : 'No drivers have registered yet'
            }
          </p>
        </div>
      )}

      {/* Driver Details Modal */}
      {selectedDriver && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">
                  Driver Details - {selectedDriver.name}
                </h3>
                <button
                  onClick={() => setSelectedDriver(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle size={24} />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Personal Information */}
              <div>
                <h4 className="font-medium text-gray-800 mb-3">Personal Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Full Name:</span>
                    <span className="font-medium ml-2">{selectedDriver.name}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium ml-2">{selectedDriver.email}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Phone:</span>
                    <span className="font-medium ml-2">{selectedDriver.phone}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Driver ID:</span>
                    <span className="font-medium ml-2">DRV{selectedDriver.id?.toString().padStart(6, '0')}</span>
                  </div>
                </div>
              </div>

              {/* Vehicle Information */}
              <div>
                <h4 className="font-medium text-gray-800 mb-3">Vehicle Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Vehicle Type:</span>
                    <span className="font-medium ml-2">{selectedDriver.vehicleType}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">License Plate:</span>
                    <span className="font-medium ml-2">{selectedDriver.vehicleNumber}</span>
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div>
                <h4 className="font-medium text-gray-800 mb-3">Performance Metrics</h4>
                <div className="grid grid-cols-2 gap-4">
                  {(() => {
                    const stats = getDriverStats(selectedDriver.id);
                    return (
                      <>
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <p className="text-lg font-bold">{stats.totalRides}</p>
                          <p className="text-xs text-gray-600">Total Trips</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <p className="text-lg font-bold text-green-600">{formatCurrency(stats.totalEarnings)}</p>
                          <p className="text-xs text-gray-600">Total Earned</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <p className="text-lg font-bold text-blue-600">{stats.averageRating.toFixed(1)}/5</p>
                          <p className="text-xs text-gray-600">Average Rating</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <p className="text-lg font-bold text-purple-600">{stats.cancellationRate.toFixed(1)}%</p>
                          <p className="text-xs text-gray-600">Cancellation Rate</p>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>

              {/* Recent Activity */}
              <div>
                <h4 className="font-medium text-gray-800 mb-3">Recent Activity</h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {rides
                    .filter(r => r.driverId === selectedDriver.id)
                    .slice(-5)
                    .reverse()
                    .map((ride) => (
                      <div key={ride.id} className="flex justify-between items-center p-2 bg-gray-50 rounded text-sm">
                        <span>Trip #{ride.id}</span>
                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(ride.status)}`}>
                          {ride.status}
                        </span>
                        <span>{formatCurrency(ride.fare || 0)}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageRiders;