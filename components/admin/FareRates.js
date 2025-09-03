'use client';
import { useState } from 'react';
import { useApp } from '../../app/context/AppContext';
import { Car, DollarSign } from 'lucide-react';

const FareRates = () => {
  const [fareRates, setFareRates] = useState([
    { id: 'economy', name: 'Economy', baseRate: 2.50, perKmRate: 1.20, perMinRate: 0.30 },
    { id: 'comfort', name: 'Comfort', baseRate: 3.50, perKmRate: 1.80, perMinRate: 0.45 },
    { id: 'premium', name: 'Premium', baseRate: 5.00, perKmRate: 2.50, perMinRate: 0.60 }
  ]);

  const updateFareRate = (id, field, value) => {
    setFareRates(rates => 
      rates.map(rate => 
        rate.id === id 
          ? { ...rate, [field]: parseFloat(value) }
          : rate
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Fare Rate Management</h1>
        <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fareRates.map((rate) => (
          <div key={rate.id} className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Car className="text-blue-600" size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{rate.name}</h3>
                <p className="text-sm text-gray-600">Vehicle Category</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Base Rate ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={rate.baseRate}
                  onChange={(e) => updateFareRate(rate.id, 'baseRate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Per KM Rate ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={rate.perKmRate}
                  onChange={(e) => updateFareRate(rate.id, 'perKmRate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Per Minute Rate ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={rate.perMinRate}
                  onChange={(e) => updateFareRate(rate.id, 'perMinRate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                />
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Sample Calculation</h4>
              <div className="text-sm text-gray-600">
                <p>10 KM ride, 20 minutes</p>
                <p className="font-medium text-gray-900">
                  Total: ${(rate.baseRate + (10 * rate.perKmRate) + (20 * rate.perMinRate)).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Surge Pricing Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Peak Hours Multiplier
            </label>
            <input
              type="number"
              step="0.1"
              defaultValue="1.5"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              High Demand Multiplier
            </label>
            <input
              type="number"
              step="0.1"
              defaultValue="2.0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Weather Multiplier
            </label>
            <input
              type="number"
              step="0.1"
              defaultValue="1.3"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FareRates;