import React from 'react';
import { useData } from '../../context/DataContext';

const academicYears = [
  "First Year Preparatory",
  "Second Year Preparatory",
  "Third Year Preparatory",
  "First Year Secondary",
  "Second Year Secondary",
  "Third Year Secondary",
];

export const PricingSettings: React.FC = () => {
  const { prices, updatePrices } = useData();

  const handlePriceChange = (year: string, value: string) => {
    updatePrices({ ...prices, [year]: value });
  };

  const handleSavePrices = () => {
    alert('Prices saved successfully!');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Monthly Pricing</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {academicYears.map(year => (
          <div key={year}>
            <label htmlFor={`price-${year}`} className="block text-sm font-medium text-gray-700 mb-1">
              {year}
            </label>
            <input
              type="number"
              id={`price-${year}`}
              value={prices[year] || ''}
              onChange={(e) => handlePriceChange(year, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter monthly price"
            />
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-end">
        <button
          onClick={handleSavePrices}
          className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Save Prices
        </button>
      </div>
    </div>
  );
};
