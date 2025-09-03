'use client';
import { useState, useMemo } from 'react';
import { useApp } from '../../app/context/AppContext';
import { 
  MapPin, 
  Plus, 
  Edit2, 
  Trash2, 
  Home, 
  Briefcase, 
  Heart,
  Star,
  Search,
  X,
  Save,
  Building
} from 'lucide-react';
import { validateLocation } from '../../utils/validation';
import LoadingSpinner from '../common/LoadingSpinner';

const SavedLocations = () => {
  const { savedLocations, currentUser, addSavedLocation, removeSavedLocation } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingLocation, setEditingLocation] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    type: 'other',
    notes: ''
  });
  
  const [validationErrors, setValidationErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter user's saved locations
  const userLocations = savedLocations.filter(loc => loc.userId === currentUser?.id);
  
  // Filter locations based on search
  const filteredLocations = useMemo(() => {
    if (!searchTerm) return userLocations;
    
    return userLocations.filter(location =>
      location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.address.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [userLocations, searchTerm]);

  // Location types with icons
  const locationTypes = [
    { value: 'home', label: 'Home', icon: Home, color: 'text-blue-600 bg-blue-100' },
    { value: 'work', label: 'Work', icon: Briefcase, color: 'text-green-600 bg-green-100' },
    { value: 'favorite', label: 'Favorite', icon: Heart, color: 'text-red-600 bg-red-100' },
    { value: 'other', label: 'Other', icon: MapPin, color: 'text-gray-600 bg-gray-100' }
  ];

  const getLocationIcon = (type) => {
    const locationConfig = locationTypes.find(t => t.value === type);
    return locationConfig || locationTypes[3]; // Default to 'other'
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const validation = validateLocation(formData);
    setValidationErrors(validation.fieldValidations || {});
    return validation.isValid;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      if (editingLocation) {
        // Update existing location (would need API endpoint)
        console.log('Update location:', editingLocation.id, formData);
      } else {
        // Add new location
        const newLocation = {
          ...formData,
          userId: currentUser.id
        };
        addSavedLocation(newLocation);
      }
      
      // Reset form
      setFormData({
        name: '',
        address: '',
        type: 'other',
        notes: ''
      });
      setShowAddForm(false);
      setEditingLocation(null);
      setValidationErrors({});
    } catch (error) {
      console.error('Failed to save location:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (location) => {
    setFormData({
      name: location.name,
      address: location.address,
      type: location.type || 'other',
      notes: location.notes || ''
    });
    setEditingLocation(location);
    setShowAddForm(true);
  };

  const handleDelete = (locationId) => {
    if (window.confirm('Are you sure you want to delete this location?')) {
      removeSavedLocation(locationId);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      address: '',
      type: 'other',
      notes: ''
    });
    setShowAddForm(false);
    setEditingLocation(null);
    setValidationErrors({});
  };

  const quickAddLocations = [
    { name: 'Home', icon: Home, placeholder: 'Enter your home address' },
    { name: 'Work', icon: Briefcase, placeholder: 'Enter your work address' },
    { name: 'Gym', icon: Building, placeholder: 'Enter your gym address' }
  ];

  const handleQuickAdd = (locationType) => {
    setFormData({
      name: locationType.name,
      address: '',
      type: locationType.name.toLowerCase(),
      notes: ''
    });
    setShowAddForm(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Saved Locations</h1>
          <p className="text-gray-600">Quick access to your favorite places</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={18} />
          <span>Add Location</span>
        </button>
      </div>

      {/* Quick Add Suggestions (if no locations exist) */}
      {userLocations.length === 0 && !showAddForm && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Get Started</h2>
          <p className="text-gray-600 mb-6">Add your most frequently visited places for faster booking</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickAddLocations.map((location, index) => {
              const Icon = location.icon;
              return (
                <button
                  key={index}
                  onClick={() => handleQuickAdd(location)}
                  className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors group"
                >
                  <div className="flex flex-col items-center space-y-2">
                    <Icon className="text-gray-400 group-hover:text-blue-600 transition-colors" size={32} />
                    <span className="font-medium text-gray-700 group-hover:text-blue-700">
                      Add {location.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Add/Edit Location Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-800">
              {editingLocation ? 'Edit Location' : 'Add New Location'}
            </h2>
            <button
              onClick={handleCancel}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            {/* Location Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Home, Office, Gym"
                className={`input-field ${validationErrors.name ? 'input-error' : ''}`}
              />
              {validationErrors.name && (
                <p className="text-red-500 text-xs mt-1">{validationErrors.name.errors?.[0]}</p>
              )}
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Address *
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Enter the complete address"
                rows={3}
                className={`input-field resize-none ${validationErrors.address ? 'input-error' : ''}`}
              />
              {validationErrors.address && (
                <p className="text-red-500 text-xs mt-1">{validationErrors.address.errors?.[0]}</p>
              )}
            </div>

            {/* Location Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {locationTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                      className={`p-3 border-2 rounded-lg transition-all ${
                        formData.type === type.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-1">
                        <Icon 
                          className={formData.type === type.value ? 'text-blue-600' : 'text-gray-500'} 
                          size={20} 
                        />
                        <span className={`text-xs font-medium ${
                          formData.type === type.value ? 'text-blue-600' : 'text-gray-600'
                        }`}>
                          {type.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (Optional)
              </label>
              <input
                type="text"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="e.g., Use back entrance, Gate code: 1234"
                className="input-field"
              />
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
                <span>{editingLocation ? 'Update Location' : 'Save Location'}</span>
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
      )}

      {/* Search and Filter */}
      {userLocations.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search saved locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>
      )}

      {/* Locations List */}
      {filteredLocations.length > 0 ? (
        <div className="grid gap-4">
          {filteredLocations.map((location) => {
            const locationConfig = getLocationIcon(location.type);
            const Icon = locationConfig.icon;
            
            return (
              <div key={location.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${locationConfig.color}`}>
                      <Icon size={20} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-800">{location.name}</h3>
                      <p className="text-gray-600 text-sm mt-1">{location.address}</p>
                      {location.notes && (
                        <p className="text-gray-500 text-xs mt-2 italic">{location.notes}</p>
                      )}
                      <div className="flex items-center space-x-3 mt-3">
                        <span className={`text-xs px-2 py-1 rounded-full ${locationConfig.color}`}>
                          {locationConfig.label}
                        </span>
                        <span className="text-xs text-gray-500">
                          Added {new Date(location.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(location)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(location.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : userLocations.length > 0 ? (
        // No search results
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <Search className="mx-auto mb-4 text-gray-300" size={48} />
          <h3 className="text-lg font-medium text-gray-800 mb-2">No matching locations</h3>
          <p className="text-gray-600">Try adjusting your search terms</p>
        </div>
      ) : null}

      {/* Usage Tips */}
      {userLocations.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Star className="text-blue-600" size={14} />
            </div>
            <div>
              <h3 className="font-medium text-blue-800 mb-1">Pro Tips</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Use specific landmark names for easier identification</li>
                <li>• Add special instructions in notes (gate codes, parking details)</li>
                <li>• Save both home and work addresses for daily commute shortcuts</li>
                <li>• Categorize locations properly for better organization</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedLocations;