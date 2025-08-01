import React from 'react';

export function ImpactChart() {
  const data = [
    { week: 'Week 1', co2: 2.1, water: 150, waste: 0.8 },
    { week: 'Week 2', co2: 3.5, water: 220, waste: 1.2 },
    { week: 'Week 3', co2: 4.8, water: 380, waste: 1.8 },
    { week: 'Week 4', co2: 5.1, water: 450, waste: 2.3 }
  ];

  const maxCo2 = Math.max(...data.map(d => d.co2));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-500">CO₂ Saved (kg)</span>
        <span className="text-emerald-600 font-medium">{maxCo2}kg this month</span>
      </div>
      
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="w-16 text-sm text-gray-600">{item.week}</div>
            <div className="flex-1 bg-gray-100 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(item.co2 / maxCo2) * 100}%` }}
              />
            </div>
            <div className="w-12 text-sm font-medium text-gray-900">{item.co2}kg</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <div className="text-lg font-bold text-blue-600">1,200L</div>
          <div className="text-xs text-gray-500">Water Saved</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-orange-600">6.1kg</div>
          <div className="text-xs text-gray-500">Waste Diverted</div>
        </div>
      </div>
    </div>
  );
}