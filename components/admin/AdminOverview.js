'use client';
import { useState, useMemo } from 'react';
import { useApp } from '../../app/context/AppContext';
import { 
  Users, 
  Car, 
  DollarSign, 
  TrendingUp,
  Clock,
  Star,
  AlertCircle,
  CheckCircle,
  XCircle,
  BarChart3,
  Activity,
  Target,
  Zap
} from 'lucide-react';
import { formatCurrency } from '../../utils/calculation';

const AdminOverview = () => {
  const { users, rides, vehicleTypes } = useApp();
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  // Calculate key metrics
  const metrics = useMemo(() => {
    const totalUsers = users.filter(u => u.type === 'user').length;
    const totalDrivers = users.filter(u => u.type === 'rider').length;
    const totalRides = rides.length;
    const completedRides = rides.filter(r => r.status === 'completed').length;
    const cancelledRides = rides.filter(r => r.status === 'cancelled').length;
    const activeRides = rides.filter(r => ['pending', 'accepted', 'in_progress'].includes(r.status)).length;
    
    const totalRevenue = rides
      .filter(r => r.status === 'completed')
      .reduce((sum, ride) => sum + (ride.fare || 0), 0);
    
    const averageRideValue = completedRides > 0 ? totalRevenue / completedRides : 0;
    const completionRate = totalRides > 0 ? (completedRides / totalRides) * 100 : 0;
    const cancellationRate = totalRides > 0 ? (cancelledRides / totalRides) * 100 : 0;
    
    return {
      totalUsers,
      totalDrivers,
      totalRides,
      completedRides,
      cancelledRides,
      activeRides,
      totalRevenue,
      averageRideValue,
      completionRate,
      cancellationRate
    };
  }, [users, rides]);

  // Recent activity data
  const recentActivity = useMemo(() => {
    return rides
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 10)
      .map(ride => {
        const user = users.find(u => u.id === ride.userId);
        const driver = users.find(u => u.id === ride.driverId);
        
        return {
          ...ride,
          userName: user?.name || 'Unknown User',
          driverName: driver?.name || 'Unassigned'
        };
      });
  }, [rides, users]);

  // Driver performance data
  const driverPerformance = useMemo(() => {
    const drivers = users.filter(u => u.type === 'rider');
    
    return drivers.map(driver => {
      const driverRides = rides.filter(r => r.driverId === driver.id);
      const completedRides = driverRides.filter(r => r.status === 'completed');
      const earnings = completedRides.reduce((sum, ride) => sum + ((ride.fare || 0) * 0.8), 0); // 80% to driver
      
      return {
        id: driver.id,
        name: driver.name,
        totalRides: driverRides.length,
        completedRides: completedRides.length,
        earnings,
        rating: driver.rating || 5.0,
        isAvailable: driver.isAvailable || false
      };
    }).sort((a, b) => b.earnings - a.earnings).slice(0, 5);
  }, [users, rides]);

  // Mock chart data for demonstration
  const chartData = {
    daily: [
      { day: 'Mon', rides: 45, revenue: 890 },
      { day: 'Tue', rides: 52, revenue: 1020 },
      { day: 'Wed', rides: 48, revenue: 945 },
      { day: 'Thu', rides: 61, revenue: 1180 },
      { day: 'Fri', rides: 73, revenue: 1420 },
      { day: 'Sat', rides: 85, revenue: 1650 },
      { day: 'Sun', rides: 67, revenue: 1290 }
    ]
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'in_progress': return 'text-blue-600 bg-blue-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'pending': return Clock;
      case 'in_progress': return Activity;
      case 'cancelled': return XCircle;
      default: return AlertCircle;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">System Overview</h1>
          <p className="text-gray-600">Monitor key metrics and system performance</p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="input-field text-sm"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Users</p>
              <p className="text-3xl font-bold">{metrics.totalUsers}</p>
            </div>
            <Users size={40} className="text-blue-200" />
          </div>
          <div className="mt-4 flex items-center text-blue-100 text-sm">
            <TrendingUp size={16} className="mr-1" />
            +12% from last month
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Total Drivers</p>
              <p className="text-3xl font-bold">{metrics.totalDrivers}</p>
            </div>
            <Car size={40} className="text-green-200" />
          </div>
          <div className="mt-4 flex items-center text-green-100 text-sm">
            <TrendingUp size={16} className="mr-1" />
            +8% from last month
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Total Revenue</p>
              <p className="text-3xl font-bold">{formatCurrency(metrics.totalRevenue)}</p>
            </div>
            <DollarSign size={40} className="text-purple-200" />
          </div>
          <div className="mt-4 flex items-center text-purple-100 text-sm">
            <TrendingUp size={16} className="mr-1" />
            +23% from last month
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Active Rides</p>
              <p className="text-3xl font-bold">{metrics.activeRides}</p>
            </div>
            <Activity size={40} className="text-orange-200" />
          </div>
          <div className="mt-4 flex items-center text-orange-100 text-sm">
            <Zap size={16} className="mr-1" />
            Real-time count
          </div>
        </div>
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-800">{metrics.completionRate.toFixed(1)}%</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Target className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Avg Ride Value</p>
              <p className="text-2xl font-bold text-gray-800">{formatCurrency(metrics.averageRideValue)}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <DollarSign className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Rides</p>
              <p className="text-2xl font-bold text-gray-800">{metrics.totalRides}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Car className="text-purple-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Cancellation Rate</p>
              <p className="text-2xl font-bold text-gray-800">{metrics.cancellationRate.toFixed(1)}%</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <XCircle className="text-red-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Daily Performance</h3>
            <BarChart3 className="text-gray-400" size={20} />
          </div>

          <div className="space-y-4">
            {chartData.daily.map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-700 w-8">{data.day}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 w-24">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(data.rides / 100) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800">{data.rides} rides</p>
                  <p className="text-xs text-green-600">{formatCurrency(data.revenue)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Drivers */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Top Performing Drivers</h3>
            <Star className="text-yellow-400" size={20} />
          </div>

          <div className="space-y-4">
            {driverPerformance.map((driver, index) => (
              <div key={driver.id} className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-orange-500' : 'bg-blue-500'
                  }`}>
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <p className="font-medium text-gray-800">{driver.name}</p>
                    {driver.isAvailable && (
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>{driver.completedRides} rides</span>
                    <span className="flex items-center space-x-1">
                      <Star className="text-yellow-500 fill-current" size={12} />
                      <span>{driver.rating}</span>
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{formatCurrency(driver.earnings)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Recent Activity</h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {recentActivity.map((activity) => {
            const StatusIcon = getStatusIcon(activity.status);
            
            return (
              <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getStatusColor(activity.status)}`}>
                      <StatusIcon size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">
                        Ride #{activity.id} - {activity.userName}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>{activity.pickup} → {activity.destination}</span>
                        <span>Driver: {activity.driverName}</span>
                        <span>{formatCurrency(activity.fare || 0)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                      {activity.status.replace('_', ' ').toUpperCase()}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(activity.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {recentActivity.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <Activity className="mx-auto mb-2" size={32} />
            <p>No recent activity</p>
          </div>
        )}
      </div>

      {/* System Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="text-yellow-600 mt-0.5" size={20} />
            <div>
              <h4 className="font-medium text-yellow-800">System Maintenance</h4>
              <p className="text-sm text-yellow-700 mt-1">
                Scheduled maintenance window: Sunday 2:00 AM - 4:00 AM EST
              </p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <TrendingUp className="text-blue-600 mt-0.5" size={20} />
            <div>
              <h4 className="font-medium text-blue-800">Peak Hours Alert</h4>
              <p className="text-sm text-blue-700 mt-1">
                High demand expected during evening rush (5-8 PM)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;