'use client';
import { useState } from 'react';
import { useApp } from '../../app/context/AppContext';
import { BarChart3 } from 'lucide-react';

const AdminReports = () => {
  const { rides, users } = useApp();
  const [reportType, setReportType] = useState('revenue');
  const [dateRange, setDateRange] = useState('month');

  const generateReportData = () => {
    const completedRides = rides.filter(ride => ride.status === 'completed');
    
    switch (reportType) {
      case 'revenue':
        return {
          title: 'Revenue Report',
          data: [
            { label: 'Total Revenue', value: `$${completedRides.reduce((sum, ride) => sum + ride.fare, 0).toFixed(2)}` },
            { label: 'Average Fare', value: `$${(completedRides.reduce((sum, ride) => sum + ride.fare, 0) / completedRides.length || 0).toFixed(2)}` },
            { label: 'Completed Rides', value: completedRides.length },
            { label: 'Revenue Growth', value: '+12.5%' }
          ]
        };
      case 'rides':
        return {
          title: 'Rides Report',
          data: [
            { label: 'Total Rides', value: rides.length },
            { label: 'Completed', value: rides.filter(r => r.status === 'completed').length },
            { label: 'Cancelled', value: rides.filter(r => r.status === 'cancelled').length },
            { label: 'Success Rate', value: `${((completedRides.length / rides.length) * 100).toFixed(1)}%` }
          ]
        };
      case 'drivers':
        return {
          title: 'Driver Performance Report',
          data: [
            { label: 'Active Drivers', value: users.filter(u => u.type === 'rider').length },
            { label: 'Average Rating', value: '4.8' },
            { label: 'Top Performer', value: 'Jane Smith' },
            { label: 'Driver Utilization', value: '78%' }
          ]
        };
      default:
        return { title: 'Report', data: [] };
    }
  };

  const reportData = generateReportData();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Reports & Analytics</h1>
        <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
          Export Report
        </button>
      </div>

      {/* Report Controls */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
            >
              <option value="revenue">Revenue Report</option>
              <option value="rides">Rides Report</option>
              <option value="drivers">Driver Performance</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Export Format</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none">
              <option value="pdf">PDF Report</option>
              <option value="excel">Excel Spreadsheet</option>
              <option value="csv">CSV Data</option>
            </select>
          </div>
        </div>
      </div>

      {/* Report Content */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <h2 className="text-lg font-bold text-gray-800">{reportData.title}</h2>
          <p className="text-sm text-gray-600 mt-1">Generated on {new Date().toLocaleDateString()}</p>
        </div>
        
        <div className="p-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {reportData.data.map((item, index) => (
              <div key={index} className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-lg border">
                <p className="text-sm font-medium text-gray-600 mb-1">{item.label}</p>
                <p className="text-3xl font-bold text-gray-900">{item.value}</p>
                {index < 3 && (
                  <div className="mt-2 flex items-center text-sm text-green-600">
                    <span>↗</span>
                    <span className="ml-1">vs last period</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Chart Visualization Placeholder */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 h-80 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
            <div className="text-center">
              <BarChart3 size={64} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">Interactive Analytics Charts</h3>
              <p className="text-gray-500 mb-4">Revenue trends, ride patterns, driver performance metrics</p>
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                <span>📈 Line Charts</span>
                <span>📊 Bar Charts</span>
                <span>🥧 Pie Charts</span>
              </div>
            </div>
          </div>

          {/* Additional Report Details */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold text-gray-800 mb-4">Report Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Report Period:</span>
                  <span className="font-medium">Last {dateRange}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Data Points:</span>
                  <span className="font-medium">{rides.length} records</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Generated:</span>
                  <span className="font-medium">{new Date().toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full text-left px-4 py-2 text-sm bg-white border rounded hover:bg-gray-50 transition-colors">
                  📋 Generate Detailed Report
                </button>
                <button className="w-full text-left px-4 py-2 text-sm bg-white border rounded hover:bg-gray-50 transition-colors">
                  📧 Email Report to Stakeholders
                </button>
                <button className="w-full text-left px-4 py-2 text-sm bg-white border rounded hover:bg-gray-50 transition-colors">
                  🔄 Schedule Recurring Reports
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;