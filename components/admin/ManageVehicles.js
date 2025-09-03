'use client';
import { useState } from 'react';
import { useApp } from '../../app/context/AppContext';
import { 
  Car, 
  Plus, 
  Edit2, 
  Trash2, 
  Save,
  X,
  Star,
  Users,
  DollarSign,
  Settings,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { formatCurrency } from '../../utils/calculation';
import LoadingSpinner from '../common/LoadingSpinner';

const ManageVehicles = () => {
  const { vehicleTypes, users } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    type: '',
    name: '',
    baseFare: 0,
    perKm: 0,
    perMinute: 0,
    capacity: 4,
    description: '',
    features: [],
    image: '🚗',
    color: '#3b82f6',
    isActive: true
  });

  const [newFeature, setNewFeature] = useState('');

  // Vehicle statistics
  const getVehicleStats = (vehicleType) => {
    const drivers = users.filter(u => u.type === 'rider' && u.vehicleType === vehicleType);
    const activeDrivers = drivers.filter(d => d.isAvailable);
    
    return {
      totalDrivers: drivers.length,
      activeDrivers: activeDrivers.length,
      averageRating: drivers.length > 0 ? 
        drivers.reduce((sum, d) => sum + (d.rating || 5), 0) / drivers.length : 5.0
    };
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddFeature = () => {
    if (newFeature.trim() && !formData.features.includes(newFeature.trim())) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, newFeature.trim()]
      }));
      setNewFeature('');
    }
  };

  const handleRemoveFeature = (feature) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter(f => f !== feature)
    }));
  };

  const handleSubmit = async () => {
    if (!formData.type || !formData.name || !formData.baseFare || !formData.perKm) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      // In a real app, this would call an API
      console.log('Vehicle saved:', formData);
      
      // Reset form
      setFormData({
        type: '',
        name: '',
        baseFare: 0,
        perKm: 0,
        perMinute: 0,
        capacity: 4,
        description: '',
        features: [],
        image: '🚗',
        color: '#3b82f6',
        isActive: true
      });
      setShowAddForm(false);
      setEditingVehicle(null);
    } catch (error) {
      console.error('Failed to save vehicle:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (vehicle) => {
    setFormData({
      type: vehicle.type,
      name: vehicle.name || vehicle.type,
      baseFare: vehicle.baseFare,
      perKm: vehicle.perKm,
      perMinute: vehicle.perMinute || 0,
      capacity: vehicle.capacity,
      description: vehicle.description,
      features: vehicle.features || [],
      image: vehicle.image || vehicle.icon,
      color: vehicle.color || '#3b82f6',
      isActive: true
    });
    setEditingVehicle(vehicle);
    setShowAddForm(true);
  };

  const handleCancel = () => {
    setFormData({
      type: '',
      name: '',
      baseFare: 0,
      perKm: 0,
      perMinute: 0,
      capacity: 4,
      description: '',
      features: [],
      image: '🚗',
      color: '#3b82f6',
      isActive: true
    });
    setShowAddForm(false);
    setEditingVehicle(null);
  };

  const vehicleIcons = ['🚗', '🚙', '🚐', '🚘', '🏎️', '🚖', '🚕'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Manage Vehicles</h1>
          <p className="text-gray-600">Configure vehicle types, pricing, and features</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={18} />
          <span>Add Vehicle Type</span>
        </button>
      </div>

      {/* Vehicle Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.values(vehicleTypes).map((vehicle) => {
          const stats = getVehicleStats(vehicle.type);
          
          return (
            <div key={vehicle.type} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              {/* Vehicle Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                    style={{ backgroundColor: `${vehicle.color}20`, color: vehicle.color }}
                  >
                    {vehicle.image || vehicle.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{vehicle.name || vehicle.type}</h3>
                    <p className="text-sm text-gray-600">{vehicle.capacity} passengers</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEdit(vehicle)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-4">{vehicle.description}</p>

              {/* Pricing */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Base Fare:</span>
                  <span className="font-medium">{formatCurrency(vehicle.baseFare)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Per Kilometer:</span>
                  <span className="font-medium">{formatCurrency(vehicle.perKm)}/km</span>
                </div>
                {vehicle.perMinute > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Per Minute:</span>
                    <span className="font-medium">{formatCurrency(vehicle.perMinute)}/min</span>
                  </div>
                )}
                <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                  <span className="text-gray-600">Est. 10km ride:</span>
                  <span className="font-bold text-green-600">
                    {formatCurrency(vehicle.baseFare + vehicle.perKm * 10)}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Features:</p>
                <div className="flex flex-wrap gap-1">
                  {(vehicle.features || []).slice(0, 4).map((feature, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {feature}
                    </span>
                  ))}
                  {(vehicle.features || []).length > 4 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{(vehicle.features || []).length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-200">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <Car className="text-blue-600" size={16} />
                    <span className="font-bold text-gray-800">{stats.totalDrivers}</span>
                  </div>
                  <p className="text-xs text-gray-600">Drivers</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <Users className="text-green-600" size={16} />
                    <span className="font-bold text-gray-800">{stats.activeDrivers}</span>
                  </div>
                  <p className="text-xs text-gray-600">Online</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <Star className="text-yellow-500 fill-current" size={16} />
                    <span className="font-bold text-gray-800">{stats.averageRating.toFixed(1)}</span>
                  </div>
                  <p className="text-xs text-gray-600">Rating</p>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="text-green-600" size={16} />
                  <span className="text-sm text-green-600 font-medium">Active</span>
                </div>
                <button className="text-sm text-blue-600 hover:text-blue-700">
                  View Details
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add/Edit Vehicle Form */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">
                  {editingVehicle ? 'Edit Vehicle Type' : 'Add New Vehicle Type'}
                </h3>
                <button
                  onClick={handleCancel}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Vehicle Type ID *
                  </label>
                  <input
                    type="text"
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    placeholder="e.g., economy, sedan, suv"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Display Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Economy Car"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Brief description of this vehicle type"
                  rows={3}
                  className="input-field resize-none"
                />
              </div>

              {/* Icon and Color */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Vehicle Icon
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {vehicleIcons.map((icon) => (
                      <button
                        key={icon}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, image: icon }))}
                        className={`w-12 h-12 rounded-lg border-2 text-xl flex items-center justify-center transition-colors ${
                          formData.image === icon
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Color Theme
                  </label>
                  <div className="flex space-x-2">
                    {['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'].map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, color }))}
                        className={`w-8 h-8 rounded-full border-2 ${
                          formData.color === color ? 'border-gray-800' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <div>
                <h4 className="font-medium text-gray-800 mb-3">Pricing Structure</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Base Fare ($) *
                    </label>
                    <input
                      type="number"
                      name="baseFare"
                      value={formData.baseFare}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Per Kilometer ($) *
                    </label>
                    <input
                      type="number"
                      name="perKm"
                      value={formData.perKm}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Per Minute ($)
                    </label>
                    <input
                      type="number"
                      name="perMinute"
                      value={formData.perMinute}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="input-field"
                    />
                  </div>
                </div>

                {/* Pricing Preview */}
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 mb-2">Pricing Preview:</p>
                  <div className="flex justify-between text-sm">
                    <span>10km ride (20 min):</span>
                    <span className="font-bold text-green-600">
                      {formatCurrency(
                        parseFloat(formData.baseFare || 0) + 
                        parseFloat(formData.perKm || 0) * 10 + 
                        parseFloat(formData.perMinute || 0) * 20
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Vehicle Specs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Passenger Capacity
                  </label>
                  <input
                    type="number"
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleInputChange}
                    min="1"
                    max="8"
                    className="input-field"
                  />
                </div>

                <div className="flex items-center">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleInputChange}
                      className="rounded"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Active (available for booking)
                    </span>
                  </label>
                </div>
              </div>

              {/* Features */}
              <div>
                <h4 className="font-medium text-gray-800 mb-3">Vehicle Features</h4>
                
                {/* Add Feature */}
                <div className="flex space-x-2 mb-3">
                  <input
                    type="text"
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    placeholder="Add a feature (e.g., AC, WiFi)"
                    className="flex-1 input-field"
                    onKeyPress={(e) => e.key === 'Enter' && handleAddFeature()}
                  />
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="btn-secondary"
                  >
                    Add
                  </button>
                </div>

                {/* Features List */}
                <div className="flex flex-wrap gap-2">
                  {formData.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                      <span>{feature}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(feature)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4 border-t border-gray-200">
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="btn-primary flex items-center space-x-2"
                >
                  {isSubmitting ? (
                    <LoadingSpinner size="small" color="white" />
                  ) : (
                    <Save size={16} />
                  )}
                  <span>{editingVehicle ? 'Update Vehicle' : 'Add Vehicle'}</span>
                </button>
                <button
                  onClick={handleCancel}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Vehicle Management Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <Settings className="text-blue-600 mt-0.5" size={20} />
          <div>
            <h3 className="font-medium text-blue-800 mb-2">Vehicle Management Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
              <div>
                <p className="mb-1">• Set competitive base fares to attract riders</p>
                <p className="mb-1">• Adjust per-km rates based on fuel costs</p>
                <p>• Monitor competitor pricing regularly</p>
              </div>
              <div>
                <p className="mb-1">• Add popular features to increase bookings</p>
                <p className="mb-1">• Consider surge pricing during peak hours</p>
                <p>• Track vehicle performance metrics</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageVehicles;