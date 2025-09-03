'use client';
import { useState, useMemo } from 'react';
import { useApp } from '../../app/context/AppContext';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Clock, 
  Star,
  Download,
  Filter,
  BarChart3,
  Wallet,
  Target,
  Award
} from 'lucide-react';
import { formatCurrency, calculatePeriodEarnings } from '../../utils/calculation';

const DriverEarnings = () => {
  const { rides, currentUser } = useApp();
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  // Filter rides for current driver
  const driverRides = rides.filter(ride => 
    ride.driverId === currentUser?.id && ride.status === 'completed'
  );

  // Calculate earnings for different periods
  const earningsData = useMemo(() => {
    const now = new Date();
    const periods = {
      today: {
        start: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
        end: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59)
      },
      week: {
        start: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
        end: now
      },
      month: {
        start: new Date(now.getFullYear(), now.getMonth(), 1),
        end: now
      },
      year: {
        start: new Date(selectedYear, 0, 1),
        end: new Date(selectedYear, 11, 31, 23, 59, 59)
      }
    };

    const calculations = {};
    Object.keys(periods).forEach(period => {
      calculations[period] = calculatePeriodEarnings(
        driverRides,
        periods[period].start,
        periods[period].end
      );
    });

    return calculations;
  }, [driverRides, selectedYear]);

  // Weekly earnings chart data (mock data for demonstration)
  const weeklyData = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map((day, index) => ({
      day,
      earnings: Math.random() * 200 + 50,
      trips: Math.floor(Math.random() * 10) + 1
    }));
  }, []);

  // Goals and achievements
  const goals = {
    dailyTarget: 150,
    weeklyTarget: 800,
    monthlyTarget: 3500
  };

  const achievements = [
    { title: '5-Star Service', description: 'Maintain 4.8+ rating', achieved: true, icon: '⭐' },
    { title: 'Early Bird', description: 'Complete 5 rides before 9 AM', achieved: false, icon: '🌅' },
    { title: 'Century Club', description: 'Complete 100 rides', achieved: true, icon: '💯' },
    { title: 'Weekend Warrior', description: 'Work all weekend', achieved: false, icon: '⚡' }
  ];

  const exportEarningsData = () => {
    const csvContent = [
      ['Date', 'Trips', 'Gross Earnings', 'Commission', 'Net Earnings'].join(','),
      ...driverRides.map(ride => [
        new Date(ride.createdAt).toLocaleDateString(),
        1,
        ride.fare || 0,
        (ride.fare || 0) * 0.2, // 20% commission
        (ride.fare || 0) * 0.8  // 80% to driver
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'earnings-report.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const currentPeriodData = earningsData[selectedPeriod] || {};
  const todayProgress = Math.min((earningsData.today?.netEarnings || 0) / goals.dailyTarget * 100, 100);
  const weekProgress = Math.min((earningsData.week?.netEarnings || 0) / goals.weeklyTarget * 100, 100);
  const monthProgress = Math.min((earningsData.month?.netEarnings || 0) / goals.monthlyTarget * 100, 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Earnings</h1>
          <p className="text-gray-600">Track your income and performance</p>
        </div>
        <button
          onClick={exportEarningsData}
          className="btn-secondary flex items-center space-x-2"
        >
          <Download size={16} />
          <span>Export</span>
        </button>
      </div>

      {/* Earnings Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Today's Earnings</p>
              <p className="text-2xl font-bold">
                {formatCurrency(earningsData.today?.netEarnings || 0)}
              </p>
            </div>
            <DollarSign size={32} className="text-green-200" />
          </div>
          <div className="mt-2">
            <div className="bg-green-400 bg-opacity-30 rounded-full h-2">
              <div 
                className="bg-white rounded-full h-2 transition-all duration-300"
                style={{ width: `${todayProgress}%` }}
              />
            </div>
            <p className="text-xs text-green-100 mt-1">
              {todayProgress.toFixed(0)}% of ${goals.dailyTarget} goal
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">This Week</p>
              <p className="text-2xl font-bold">
                {formatCurrency(earningsData.week?.netEarnings || 0)}
              </p>
            </div>
            <Calendar size={32} className="text-blue-200" />
          </div>
          <div className="mt-2">
            <div className="bg-blue-400 bg-opacity-30 rounded-full h-2">
              <div 
                className="bg-white rounded-full h-2 transition-all duration-300"
                style={{ width: `${weekProgress}%` }}
              />
            </div>
            <p className="text-xs text-blue-100 mt-1">
              {weekProgress.toFixed(0)}% of ${goals.weeklyTarget} goal
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">This Month</p>
              <p className="text-2xl font-bold">
                {formatCurrency(earningsData.month?.netEarnings || 0)}
              </p>
            </div>
            <TrendingUp size={32} className="text-purple-200" />
          </div>
          <div className="mt-2">
            <div className="bg-purple-400 bg-opacity-30 rounded-full h-2">
              <div 
                className="bg-white rounded-full h-2 transition-all duration-300"
                style={{ width: `${monthProgress}%` }}
              />
            </div>
            <p className="text-xs text-purple-100 mt-1">
              {monthProgress.toFixed(0)}% of ${goals.monthlyTarget} goal
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100">Total Earned</p>
              <p className="text-2xl font-bold">
                {formatCurrency(currentUser?.earnings || 0)}
              </p>
            </div>
            <Wallet size={32} className="text-amber-200" />
          </div>
          <div className="mt-2">
            <p className="text-xs text-amber-100">
              From {currentUser?.totalTrips || 0} completed trips
            </p>
          </div>
        </div>
      </div>

      {/* Period Selection */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-800">Detailed Earnings</h2>
          <div className="flex space-x-2">
            {[
              { key: 'today', label: 'Today' },
              { key: 'week', label: 'Week' },
              { key: 'month', label: 'Month' },
              { key: 'year', label: 'Year' }
            ].map((period) => (
              <button
                key={period.key}
                onClick={() => setSelectedPeriod(period.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedPeriod === period.key
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        {/* Earnings Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Trips:</span>
              <span className="font-bold text-gray-800">{currentPeriodData.rideCount || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Gross Earnings:</span>
              <span className="font-bold text-gray-800">
                {formatCurrency(currentPeriodData.totalFare || 0)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Platform Fee:</span>
              <span className="font-bold text-red-600">
                -{formatCurrency(currentPeriodData.totalCommission || 0)}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-gray-200">
              <span className="text-gray-800 font-medium">Net Earnings:</span>
              <span className="font-bold text-green-600 text-xl">
                {formatCurrency(currentPeriodData.netEarnings || 0)}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Average per Trip:</span>
              <span className="font-bold text-gray-800">
                {formatCurrency(currentPeriodData.averageRideValue || 0)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Online Hours:</span>
              <span className="font-bold text-gray-800">32h 15m</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Hourly Rate:</span>
              <span className="font-bold text-gray-800">$24.50/hr</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Acceptance Rate:</span>
              <span className="font-bold text-green-600">95%</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Rating:</span>
              <div className="flex items-center space-x-1">
                <Star className="text-yellow-500 fill-current" size={16} />
                <span className="font-bold text-gray-800">{currentUser?.rating || '5.0'}</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Cancellation Rate:</span>
              <span className="font-bold text-gray-800">2%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Tips Received:</span>
              <span className="font-bold text-green-600">$125.50</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Bonuses:</span>
              <span className="font-bold text-blue-600">$45.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-800">Weekly Performance</h2>
          <BarChart3 className="text-gray-400" size={20} />
        </div>

        <div className="grid grid-cols-7 gap-2">
          {weeklyData.map((data, index) => (
            <div key={index} className="text-center">
              <div className="relative h-24 bg-gray-100 rounded-lg mb-2 flex items-end justify-center">
                <div
                  className="bg-blue-600 rounded-lg w-full transition-all duration-300 flex items-end justify-center pb-1"
                  style={{ height: `${Math.max((data.earnings / 250) * 100, 10)}%` }}
                >
                  <span className="text-white text-xs font-medium">
                    ${Math.round(data.earnings)}
                  </span>
                </div>
              </div>
              <p className="text-xs font-medium text-gray-800">{data.day}</p>
              <p className="text-xs text-gray-600">{data.trips} trips</p>
            </div>
          ))}
        </div>
      </div>

      {/* Goals and Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Goals */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Target className="text-blue-600" size={20} />
            <h2 className="text-lg font-semibold text-gray-800">Goals</h2>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">Daily Goal</span>
                <span className="text-sm font-medium">
                  {formatCurrency(earningsData.today?.netEarnings || 0)} / {formatCurrency(goals.dailyTarget)}
                </span>
              </div>
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-600 rounded-full h-2 transition-all duration-300"
                  style={{ width: `${todayProgress}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">Weekly Goal</span>
                <span className="text-sm font-medium">
                  {formatCurrency(earningsData.week?.netEarnings || 0)} / {formatCurrency(goals.weeklyTarget)}
                </span>
              </div>
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 rounded-full h-2 transition-all duration-300"
                  style={{ width: `${weekProgress}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">Monthly Goal</span>
                <span className="text-sm font-medium">
                  {formatCurrency(earningsData.month?.netEarnings || 0)} / {formatCurrency(goals.monthlyTarget)}
                </span>
              </div>
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-600 rounded-full h-2 transition-all duration-300"
                  style={{ width: `${monthProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Award className="text-yellow-600" size={20} />
            <h2 className="text-lg font-semibold text-gray-800">Achievements</h2>
          </div>

          <div className="space-y-3">
            {achievements.map((achievement, index) => (
              <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg ${
                achievement.achieved ? 'bg-green-50 border border-green-200' : 'bg-gray-50'
              }`}>
                <span className="text-2xl">{achievement.icon}</span>
                <div className="flex-1">
                  <p className={`font-medium ${
                    achievement.achieved ? 'text-green-800' : 'text-gray-800'
                  }`}>
                    {achievement.title}
                  </p>
                  <p className={`text-sm ${
                    achievement.achieved ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    {achievement.description}
                  </p>
                </div>
                {achievement.achieved && (
                  <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center">
                    <span className="text-xs">✓</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tips for Maximizing Earnings */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-800 mb-4">💡 Tips to Maximize Earnings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <p className="text-blue-700">• Work during peak hours (7-9 AM, 5-8 PM)</p>
            <p className="text-blue-700">• Position yourself near airports and business districts</p>
            <p className="text-blue-700">• Maintain a high rating for more ride requests</p>
          </div>
          <div className="space-y-2">
            <p className="text-blue-700">• Accept rides strategically to minimize dead miles</p>
            <p className="text-blue-700">• Keep your vehicle clean and well-maintained</p>
            <p className="text-blue-700">• Be friendly and professional with passengers</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverEarnings;