'use client';
import { useState } from 'react';
import { useApp } from '../../app/context/AppContext';
import { 
  User, 
  Car, 
  Star, 
  Shield, 
  FileText, 
  Camera,
  Edit2,
  Save,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  CheckCircle,
  AlertCircle,
  Upload
} from 'lucide-react';
import { formatCurrency } from '../../utils/calculation';
import LoadingSpinner from '../common/LoadingSpinner';

const DriverProfile = () => {
  const { currentUser, updateUserProfile } = useApp();
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    vehicleType: currentUser?.vehicleType || '',
    vehicleNumber: currentUser?.vehicleNumber || '',
    emergencyContact: currentUser?.emergencyContact || '',
    emergencyPhone: currentUser?.emergencyPhone || ''
  });

  const [documents, setDocuments] = useState({
    license: { status: 'verified', uploadDate: '2024-01-15', expiryDate: '2026-12-31' },
    insurance: { status: 'verified', uploadDate: '2024-01-20', expiryDate: '2025-06-30' },
    registration: { status: 'pending', uploadDate: '2024-02-01', expiryDate: '2025-12-31' },
    photo: { status: 'verified', uploadDate: '2024-01-10', expiryDate: null }
  });

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'vehicle', label: 'Vehicle Info', icon: Car },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'performance', label: 'Performance', icon: Star }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    setIsSubmitting(true);
    try {
      await updateUserProfile(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: currentUser?.name || '',
      phone: currentUser?.phone || '',
      email: currentUser?.email || '',
      vehicleType: currentUser?.vehicleType || '',
      vehicleNumber: currentUser?.vehicleNumber || '',
      emergencyContact: currentUser?.emergencyContact || '',
      emergencyPhone: currentUser?.emergencyPhone || ''
    });
    setIsEditing(false);
  };

  const getDocumentStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      case 'expired': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getDocumentStatusIcon = (status) => {
    switch (status) {
      case 'verified': return CheckCircle;
      case 'pending': return Clock;
      case 'rejected': return X;
      case 'expired': return AlertCircle;
      default: return AlertCircle;
    }
  };

  const driverStats = {
    totalTrips: currentUser?.totalTrips || 0,
    totalEarnings: currentUser?.earnings || 0,
    rating: currentUser?.rating || 5.0,
    acceptanceRate: 95,
    cancellationRate: 2,
    onTimePercentage: 98,
    memberSince: currentUser?.joinedDate || new Date()
  };

  const performanceMetrics = [
    { label: 'Total Trips', value: driverStats.totalTrips, icon: Car },
    { label: 'Total Earned', value: formatCurrency(driverStats.totalEarnings), icon: Award },
    { label: 'Average Rating', value: `${driverStats.rating}/5.0`, icon: Star },
    { label: 'Acceptance Rate', value: `${driverStats.acceptanceRate}%`, icon: CheckCircle },
    { label: 'Cancellation Rate', value: `${driverStats.cancellationRate}%`, icon: X },
    { label: 'On-Time %', value: `${driverStats.onTimePercentage}%`, icon: Clock }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            {/* Profile Picture */}
            <div className="relative">
              <div className="w-24 h-24 bg-green-600 text-white rounded-full flex items-center justify-center text-3xl font-bold">
                {currentUser?.name?.charAt(0) || 'D'}
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-gray-700">
                <Camera size={16} />
              </button>
            </div>

            {/* Driver Info */}
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{currentUser?.name}</h1>
              <p className="text-gray-600">{currentUser?.email}</p>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-1">
                  <Star className="text-yellow-500 fill-current" size={20} />
                  <span className="font-semibold text-gray-800">{driverStats.rating}</span>
                  <span className="text-gray-600">({driverStats.totalTrips} trips)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Car className="text-blue-600" size={16} />
                  <span className="text-gray-600">{currentUser?.vehicleType}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Driver Status */}
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-green-600">Active Driver</span>
            </div>
            <p className="text-sm text-gray-600">
              Member since {new Date(driverStats.memberSince).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-800">{driverStats.totalTrips}</p>
            <p className="text-sm text-gray-600">Total Trips</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(driverStats.totalEarnings)}
            </p>
            <p className="text-sm text-gray-600">Total Earned</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{driverStats.acceptanceRate}%</p>
            <p className="text-sm text-gray-600">Acceptance Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">{driverStats.rating}/5</p>
            <p className="text-sm text-gray-600">Average Rating</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-sm">
        <nav className="flex space-x-8 p-6 border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-green-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-6">
          {/* Personal Information Tab */}
          {activeTab === 'personal' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">Personal Information</h2>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Edit2 size={16} />
                    <span>Edit Profile</span>
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={`input-field pl-10 ${!isEditing ? 'bg-gray-50' : ''}`}
                    />
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={`input-field pl-10 ${!isEditing ? 'bg-gray-50' : ''}`}
                    />
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={`input-field pl-10 ${!isEditing ? 'bg-gray-50' : ''}`}
                    />
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Driver ID</label>
                  <div className="input-field bg-gray-50">
                    DRV{currentUser?.id?.toString().padStart(6, '0')}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact</label>
                  <input
                    type="text"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    placeholder="Emergency contact name"
                    className={`input-field ${!isEditing ? 'bg-gray-50' : ''}`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Phone</label>
                  <input
                    type="tel"
                    name="emergencyPhone"
                    value={formData.emergencyPhone}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    placeholder="Emergency contact phone"
                    className={`input-field ${!isEditing ? 'bg-gray-50' : ''}`}
                  />
                </div>
              </div>

              {isEditing && (
                <div className="flex space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={handleSave}
                    disabled={isSubmitting}
                    className="btn-primary flex items-center space-x-2"
                  >
                    {isSubmitting ? (
                      <LoadingSpinner size="small" color="white" />
                    ) : (
                      <Save size={16} />
                    )}
                    <span>Save Changes</span>
                  </button>
                  <button
                    onClick={handleCancel}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <X size={16} />
                    <span>Cancel</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Vehicle Information Tab */}
          {activeTab === 'vehicle' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-800">Vehicle Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Type</label>
                  <div className="input-field bg-gray-50">
                    {currentUser?.vehicleType}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">License Plate</label>
                  <div className="input-field bg-gray-50">
                    {currentUser?.vehicleNumber}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Color</label>
                  <div className="input-field bg-gray-50">
                    Silver
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Model</label>
                  <div className="input-field bg-gray-50">
                    Toyota Camry 2020
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Seating Capacity</label>
                  <div className="input-field bg-gray-50">
                    4 passengers
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Status</label>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="text-green-600" size={20} />
                    <span className="text-green-600 font-medium">Active & Verified</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-medium text-blue-800 mb-2">Vehicle Features</h3>
                <div className="flex flex-wrap gap-2">
                  {['Air Conditioning', 'Music System', 'Phone Charger', 'WiFi', 'GPS Navigation'].map((feature) => (
                    <span key={feature} className="bg-white px-3 py-1 rounded-full text-sm text-blue-800 border border-blue-300">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-800">Documents & Verification</h2>
              
              <div className="grid gap-4">
                {Object.entries(documents).map(([docType, doc]) => {
                  const StatusIcon = getDocumentStatusIcon(doc.status);
                  
                  return (
                    <div key={docType} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getDocumentStatusColor(doc.status)}`}>
                            <StatusIcon size={20} />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800 capitalize">
                              {docType === 'photo' ? 'Profile Photo' : `Driver's ${docType}`}
                            </h3>
                            <p className={`text-sm capitalize ${doc.status === 'verified' ? 'text-green-600' : 'text-gray-600'}`}>
                              {doc.status}
                            </p>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-sm text-gray-600">
                            Uploaded: {new Date(doc.uploadDate).toLocaleDateString()}
                          </p>
                          {doc.expiryDate && (
                            <p className="text-sm text-gray-600">
                              Expires: {new Date(doc.expiryDate).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                        
                        <button className="btn-secondary flex items-center space-x-2">
                          <Upload size={16} />
                          <span>Update</span>
                        </button>
                      </div>
                      
                      {doc.status === 'pending' && (
                        <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded">
                          <p className="text-sm text-yellow-800">
                            Document is under review. You'll be notified once verification is complete.
                          </p>
                        </div>
                      )}
                      
                      {doc.status === 'rejected' && (
                        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded">
                          <p className="text-sm text-red-800">
                            Document was rejected. Please upload a clearer image that meets our requirements.
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h3 className="font-medium text-gray-800 mb-2">Document Requirements</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• All documents must be clearly visible and unobscured</li>
                  <li>• Photos should be in color and high resolution</li>
                  <li>• Documents must be current and not expired</li>
                  <li>• Profile photo should show your face clearly</li>
                </ul>
              </div>
            </div>
          )}

          {/* Performance Tab */}
          {activeTab === 'performance' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-800">Performance Metrics</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {performanceMetrics.map((metric, index) => {
                  const Icon = metric.icon;
                  return (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Icon className="text-blue-600" size={20} />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-gray-800">{metric.value}</p>
                          <p className="text-sm text-gray-600">{metric.label}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Performance Chart Placeholder */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-medium text-gray-800 mb-4">Rating Trend (Last 30 days)</h3>
                <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <BarChart3 size={48} className="mx-auto mb-2" />
                    <p>Performance chart would be displayed here</p>
                  </div>
                </div>
              </div>

              {/* Recent Feedback */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-medium text-gray-800 mb-4">Recent Passenger Feedback</h3>
                <div className="space-y-3">
                  {[
                    { rating: 5, comment: "Excellent service, very professional driver!", date: "2 days ago" },
                    { rating: 5, comment: "Clean car and smooth ride. Highly recommended!", date: "5 days ago" },
                    { rating: 4, comment: "Good experience overall, on time pickup.", date: "1 week ago" }
                  ].map((feedback, index) => (
                    <div key={index} className="border-l-4 border-green-500 pl-4">
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={i < feedback.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500">{feedback.date}</span>
                      </div>
                      <p className="text-sm text-gray-700">"{feedback.comment}"</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DriverProfile;