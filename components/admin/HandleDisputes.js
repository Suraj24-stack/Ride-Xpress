'use client';
import { useState } from 'react';
import { useApp } from '../../app/context/AppContext';
import { AlertCircle } from 'lucide-react';

const HandleDisputes = () => {
  const [disputes] = useState([
    {
      id: 1,
      rideId: 'RX001',
      user: 'John Doe',
      driver: 'Jane Smith',
      type: 'fare_dispute',
      amount: 25.50,
      status: 'pending',
      description: 'Customer claims route was longer than necessary',
      date: '2024-03-15',
      priority: 'high'
    },
    {
      id: 2,
      rideId: 'RX002',
      user: 'Alice Johnson',
      driver: 'Bob Wilson',
      type: 'service_complaint',
      amount: 0,
      status: 'investigating',
      description: 'Driver was rude and unprofessional',
      date: '2024-03-14',
      priority: 'medium'
    },
    {
      id: 3,
      rideId: 'RX003',
      user: 'Mike Davis',
      driver: 'Sarah Connor',
      type: 'payment_issue',
      amount: 18.75,
      status: 'pending',
      description: 'Double charged for the same ride',
      date: '2024-03-13',
      priority: 'high'
    },
    {
      id: 4,
      rideId: 'RX004',
      user: 'Emma Wilson',
      driver: 'Tom Anderson',
      type: 'safety_concern',
      amount: 0,
      status: 'investigating',
      description: 'Driver was speeding and driving recklessly',
      date: '2024-03-12',
      priority: 'high'
    }
  ]);

  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const filteredDisputes = disputes.filter(dispute => {
    const statusMatch = filterStatus === 'all' || dispute.status === filterStatus;
    const priorityMatch = filterPriority === 'all' || dispute.priority === filterPriority;
    return statusMatch && priorityMatch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'investigating': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeLabel = (type) => {
    return type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Handle Disputes</h1>
          <p className="text-sm text-gray-600 mt-1">
            {disputes.filter(d => d.status === 'pending').length} pending disputes require attention
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">
              {disputes.filter(d => d.priority === 'high').length} high priority
            </span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="investigating">Investigating</option>
              <option value="resolved">Resolved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Priority</label>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
            >
              <option value="all">All Priority</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>

          <div className="flex items-end">
            <button className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              Export Disputes
            </button>
          </div>
        </div>
      </div>

      {/* Disputes List */}
      <div className="space-y-4">
        {filteredDisputes.map((dispute) => (
          <div key={dispute.id} className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  dispute.priority === 'high' ? 'bg-red-100' : 
                  dispute.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
                }`}>
                  <AlertCircle className={`${
                    dispute.priority === 'high' ? 'text-red-600' : 
                    dispute.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                  }`} size={20} />
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-bold text-gray-900">Dispute #{dispute.id}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${getPriorityColor(dispute.priority)}`}>
                      {dispute.priority} priority
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">Ride ID: {dispute.rideId}</p>
                  <p className="text-sm text-gray-600">{dispute.date}</p>
                  <span className={`inline-block mt-1 px-2 py-1 text-xs rounded-full font-medium ${getStatusColor(dispute.status)}`}>
                    {dispute.status}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{getTypeLabel(dispute.type)}</p>
                {dispute.amount > 0 && (
                  <p className="text-lg font-bold text-red-600">${dispute.amount}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Parties Involved</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-medium text-blue-900">Rider</p>
                      <p className="text-sm text-blue-700">{dispute.user}</p>
                    </div>
                    <button className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors">
                      View Profile
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium text-green-900">Driver</p>
                      <p className="text-sm text-green-700">{dispute.driver}</p>
                    </div>
                    <button className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Dispute Description</h4>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700 leading-relaxed">{dispute.description}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t">
              <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors">
                ✅ Approve Refund
              </button>
              <button className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors">
                ❌ Reject Dispute
              </button>
              <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors">
                📧 Request More Info
              </button>
              <button className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors">
                🔍 Investigate
              </button>
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                📊 View Ride Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredDisputes.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm border">
          <AlertCircle className="mx-auto mb-4 text-gray-400" size={48} />
          <p className="text-gray-600 mb-2">No disputes match your filters</p>
          <button 
            onClick={() => {
              setFilterStatus('all');
              setFilterPriority('all');
            }}
            className="text-red-600 hover:text-red-700 text-sm font-medium"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default HandleDisputes;