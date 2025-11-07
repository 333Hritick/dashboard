import React from 'react';
import { BarChart3, TrendingUp, Calendar, Download } from 'lucide-react';

interface AnalyticsProps {
  energyData: {
    production: number;
    consumption: number;
    surplus: number;
    credits: number;
  };
}

const Analytics: React.FC<AnalyticsProps> = ({ energyData }) => {
  const weeklyData = [
    { day: 'Mon', production: 42, consumption: 38, surplus: 4 },
    { day: 'Tue', production: 45, consumption: 35, surplus: 10 },
    { day: 'Wed', production: 48, consumption: 40, surplus: 8 },
    { day: 'Thu', production: 44, consumption: 36, surplus: 8 },
    { day: 'Fri', production: 46, consumption: 42, surplus: 4 },
    { day: 'Sat', production: 50, consumption: 45, surplus: 5 },
    { day: 'Sun', production: energyData.production, consumption: energyData.consumption, surplus: energyData.surplus }
  ];

  const monthlyRevenue = [
    { month: 'Jan', revenue: 245 },
    { month: 'Feb', revenue: 312 },
    { month: 'Mar', revenue: 398 },
    { month: 'Apr', revenue: 456 },
    { month: 'May', revenue: 523 },
    { month: 'Jun', revenue: 601 }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Energy Analytics</h2>
        <p className="text-gray-600">
          Comprehensive insights into your energy production, consumption, and trading performance
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Weekly Average</h3>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-green-600">46.1 kWh</p>
          <p className="text-sm text-gray-500 mt-2">Production per day</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Total Surplus</h3>
            <BarChart3 className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-blue-600">47 kWh</p>
          <p className="text-sm text-gray-500 mt-2">This week</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Revenue</h3>
            <TrendingUp className="w-5 h-5 text-purple-500" />
          </div>
          <p className="text-3xl font-bold text-purple-600">$601</p>
          <p className="text-sm text-gray-500 mt-2">This month</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Efficiency</h3>
            <Calendar className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-3xl font-bold text-yellow-600">94.2%</p>
          <p className="text-sm text-gray-500 mt-2">System efficiency</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Energy Chart */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Weekly Energy Overview</h3>
            <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-800">
              <Download className="w-4 h-4" />
              <span className="text-sm">Export</span>
            </button>
          </div>
          
          <div className="space-y-4">
            {weeklyData.map((day, index) => (
              <div key={day.day} className="flex items-center space-x-4">
                <span className="w-8 text-sm text-gray-600">{day.day}</span>
                <div className="flex-1 flex items-center space-x-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-4 relative">
                    <div 
                      className="bg-gradient-to-r from-yellow-400 to-orange-500 h-4 rounded-full"
                      style={{ width: `${(day.production / 60) * 100}%` }}
                    ></div>
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full absolute top-0"
                      style={{ width: `${(day.consumption / 60) * 100}%`, opacity: 0.7 }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12">{day.production}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-center space-x-6 mt-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
              <span className="text-gray-600">Production</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-70"></div>
              <span className="text-gray-600">Consumption</span>
            </div>
          </div>
        </div>

        {/* Monthly Revenue Chart */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Monthly Revenue</h3>
            <button className="flex items-center space-x-2 text-green-600 hover:text-green-800">
              <Download className="w-4 h-4" />
              <span className="text-sm">Export</span>
            </button>
          </div>
          
          <div className="space-y-4">
            {monthlyRevenue.map((month) => (
              <div key={month.month} className="flex items-center space-x-4">
                <span className="w-8 text-sm text-gray-600">{month.month}</span>
                <div className="flex-1 flex items-center space-x-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-teal-600 h-4 rounded-full"
                      style={{ width: `${(month.revenue / 650) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12">${month.revenue}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance Insights</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-2">Peak Production</h4>
            <p className="text-2xl font-bold text-green-600">50 kWh</p>
            <p className="text-sm text-green-700 mt-1">Achieved on Saturday</p>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 mb-2">Best Trading Day</h4>
            <p className="text-2xl font-bold text-blue-600">$15.60</p>
            <p className="text-sm text-blue-700 mt-1">Tuesday earnings</p>
          </div>
          
          <div className="bg-purple-50 rounded-lg p-4">
            <h4 className="font-semibold text-purple-800 mb-2">Carbon Offset</h4>
            <p className="text-2xl font-bold text-purple-600">125 kg</p>
            <p className="text-sm text-purple-700 mt-1">CO₂ saved this month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;