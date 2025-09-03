'use client';
import { useState, useMemo } from 'react';
import { useApp } from '../../app/context/AppContext';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Star, 
  Filter,
  Search,
  Download,
  Eye,
  MoreVertical,
  Car
} from 'lucide-react';
import { formatCurrency } from '../../utils/calculation';
import { RIDE_STATUS } from '../../utils/constants';

const RideHistory = () => {
  const { rides, currentUser, users } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedRide, setSelectedRide] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const ridesPerPage = 10;

  // Filter rides for current user
  const userRides = rides.filter(ride => ride.userId === currentUser.id);

  // Filter and sort rides
  const filteredRides = useMemo(() => {
    let filtered = userRides;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(ride =>
        ride.pickup.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ride.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ride.id.toString().includes(searchTerm)
      );
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(ride => ride.status === filterStatus);
    }

    // Sort rides
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'highest_fare':
          return (b.fare || 0) - (a.fare || 0);
        case 'lowest_fare':
          return (a.fare || 0) - (b.fare || 0);
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    return filtered;
  }, [userRides, searchTerm, filterStatus, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredRides.length / ridesPerPage);
  const paginatedRides = filteredRides.slice(
    (currentPage - 1) * ridesPerPage,
    currentPage * ridesPerPage
  );

  // Statistics
  const stats = useMemo(() => {
    return {
      totalRides: userRides.length,
      completedRides: userRides.filter(r => r.status === 'completed').length,
      totalSpent: userRides
        .filter(r => r.status === 'completed')
        .reduce((sum, ride) => sum + (ride.fare || 0), 0),
      cancelledRides: userRides.filter(r => r.status === 'cancelled').length
    };
  }, [userRides]);

  const getStatusBadge = (status) => {
    const config = {
      pending: 'bg-yellow-100 text-yellow-800',
      accepted: 'bg-blue-100 text-blue-800',
      in_progress: 'bg-green-100 text-green-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };

    return config[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status) => {
    const text = {
      pending: 'Finding Driver',
      accepted: 'Driver Assigned',
      in_progress: 'In Progress',
      completed: 'Completed',
      cancelled: 'Cancelled'
    };

    return text[status] || status;
  };

  const exportToCSV = () => {
    const csvContent = [
      ['Date', 'Pickup', 'Destination', 'Vehicle', 'Status', 'Fare'].join(','),
      ...filteredRides.map(ride => [
        new Date(ride.createdAt).toLocaleDateString(),
        `"${ride.pickup}"`,
        `"${ride.destination}"`,
        ride.vehicleType,
        ride.status,
        ride.fare || 0
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ride-history.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Ride History</h1>
        <button
          onClick={exportToCSV}
          className="btn-secondary flex items-center space-x-2"
        >
          <Download size={16} />
          <span>Export</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Car className="text-blue-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{stats.totalRides}</p>
              <p className="text-sm text-gray-600">Total Rides</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Clock className="text-green-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{stats.completedRides}</p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 font-bold text-sm">$</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">
                {formatCurrency(stats.totalSpent)}
              </p>
              <p className="text-sm text-gray-600">Total Spent</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-red-600 font-bold text-lg">×</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{stats.cancelledRides}</p>
              <p className="text-sm text-gray-600">Cancelled</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search rides..."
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
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
              <option value="in_progress">In Progress</option>
              <option value="pending">Pending</option>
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
              <option value="highest_fare">Highest Fare</option>
              <option value="lowest_fare">Lowest Fare</option>
            </select>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-end">
            <span className="text-sm text-gray-600">
              {filteredRides.length} of {userRides.length} rides
            </span>
          </div>
        </div>
      </div>

      {/* Rides List */}
      {paginatedRides.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <Car className="mx-auto mb-4 text-gray-300" size={48} />
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            {searchTerm || filterStatus !== 'all' ? 'No matching rides found' : 'No rides yet'}
          </h3>
          <p className="text-gray-600">
            {searchTerm || filterStatus !== 'all'
              ? 'Try adjusting your search or filters'
              : 'Book your first ride to see your history here'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {paginatedRides.map((ride) => {
            const driver = users.find(u => u.id === ride.driverId);
            
            return (
              <div key={ride.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(ride.status)}`}>
                      {getStatusText(ride.status)}
                    </span>
                    <span className="text-sm text-gray-500">
                      #{ride.id}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-green-600">
                      {formatCurrency(ride.fare || 0)}
                    </span>
                    <button
                      onClick={() => setSelectedRide(ride)}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-3">
                  {/* Route Information */}
                  <div className="space-y-2">
                    <div className="flex items-start space-x-2">
                      <MapPin className="text-green-500 mt-1 flex-shrink-0" size={14} />
                      <div>
                        <p className="text-xs text-gray-500">From</p>
                        <p className="text-sm font-medium text-gray-800 line-clamp-1">
                          {ride.pickup}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <MapPin className="text-red-500 mt-1 flex-shrink-0" size={14} />
                      <div>
                        <p className="text-xs text-gray-500">To</p>
                        <p className="text-sm font-medium text-gray-800 line-clamp-1">
                          {ride.destination}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Trip Details */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Vehicle:</span>
                      <span className="font-medium">{ride.vehicleType}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Payment:</span>
                      <span className="font-medium capitalize">{ride.paymentMethod}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">
                        {new Date(ride.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Driver Info (if available) */}
                {driver && ride.status !== 'pending' && (
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {driver.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{driver.name}</p>
                        <div className="flex items-center space-x-1">
                          <Star className="text-yellow-500 fill-current" size={12} />
                          <span className="text-xs text-gray-600">{driver.rating}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">{driver.vehicleNumber}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-2 border rounded-md text-sm font-medium ${
                currentPage === page
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {page}
            </button>
          ))}
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}

      {/* Ride Details Modal */}
      {selectedRide && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">
                  Ride Details - #{selectedRide.id}
                </h3>
                <button
                  onClick={() => setSelectedRide(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  ×
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Status */}
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(selectedRide.status)}`}>
                  {getStatusText(selectedRide.status)}
                </span>
                <span className="text-sm text-gray-500">
                  {new Date(selectedRide.createdAt).toLocaleString()}
                </span>
              </div>

              {/* Route */}
              <div>
                <h4 className="font-medium text-gray-800 mb-3">Route</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-green-500 mt-1" size={16} />
                    <div>
                      <p className="text-sm text-gray-600">Pickup Location</p>
                      <p className="font-medium">{selectedRide.pickup}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-red-500 mt-1" size={16} />
                    <div>
                      <p className="text-sm text-gray-600">Destination</p>
                      <p className="font-medium">{selectedRide.destination}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trip Details */}
              <div>
                <h4 className="font-medium text-gray-800 mb-3">Trip Details</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Vehicle Type:</span>
                    <span className="font-medium ml-2">{selectedRide.vehicleType}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Payment Method:</span>
                    <span className="font-medium ml-2 capitalize">{selectedRide.paymentMethod}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Distance:</span>
                    <span className="font-medium ml-2">{selectedRide.distance?.toFixed(1) || 'N/A'} km</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Fare:</span>
                    <span className="font-medium ml-2 text-green-600">
                      {formatCurrency(selectedRide.fare || 0)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {selectedRide.notes && (
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">Special Instructions</h4>
                  <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                    {selectedRide.notes}
                  </p>
                </div>
              )}

              {/* Driver Info */}
              {selectedRide.driverId && (
                <div>
                  <h4 className="font-medium text-gray-800 mb-3">Driver Information</h4>
                  {(() => {
                    const driver = users.find(u => u.id === selectedRide.driverId);
                    return driver ? (
                      <div className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg">
                        <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                          {driver.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium">{driver.name}</p>
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-1">
                              <Star className="text-yellow-500 fill-current" size={14} />
                              <span className="text-sm">{driver.rating}</span>
                            </div>
                            <span className="text-sm text-gray-600">•</span>
                            <span className="text-sm text-gray-600">{driver.vehicleNumber}</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">Driver information not available</p>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RideHistory;