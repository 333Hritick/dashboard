import React from 'react';
import { Battery, Sun, Zap, TrendingUp, ArrowUpRight, ArrowDownRight, Shield } from 'lucide-react';
import EnergyMeter from './EnergyMeter';
import RecentTransactions from './RecentTransactions';

interface DashboardProps {
  energyData: {
    production: number;
    consumption: number;
    surplus: number;
    credits: number;
  };
  userType: string;
}

const Dashboard: React.FC<DashboardProps> = ({ energyData, userType }) => {
  const efficiency = ((energyData.production - energyData.consumption) / energyData.production * 100);
  
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Welcome back, {userType === 'producer' ? 'Energy Producer' : 'Energy Consumer'}!
        </h2>
        <p className="text-gray-600">
          Monitor your energy {userType === 'producer' ? 'production and sales' : 'consumption and purchases'} in real-time
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm">Energy Production</p>
              <p className="text-2xl font-bold">{energyData.production.toFixed(1)} kWh</p>
            </div>
            <Sun className="w-8 h-8 text-yellow-200" />
          </div>
          <div className="flex items-center mt-4">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span className="text-sm">+5.2% from yesterday</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Energy Consumption</p>
              <p className="text-2xl font-bold">{energyData.consumption.toFixed(1)} kWh</p>
            </div>
            <Zap className="w-8 h-8 text-blue-200" />
          </div>
          <div className="flex items-center mt-4">
            <ArrowDownRight className="w-4 h-4 mr-1" />
            <span className="text-sm">-2.1% from yesterday</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Surplus Energy</p>
              <p className="text-2xl font-bold">{energyData.surplus.toFixed(1)} kWh</p>
            </div>
            <Battery className="w-8 h-8 text-green-200" />
          </div>
          <div className="flex items-center mt-4">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span className="text-sm">Available for trading</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Efficiency</p>
              <p className="text-2xl font-bold">{efficiency.toFixed(1)}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-200" />
          </div>
          <div className="flex items-center mt-4">
            <Shield className="w-4 h-4 mr-1" />
            <span className="text-sm">Verified by blockchain</span>
          </div>
        </div>
      </div>

      {/* Real-time Meters */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EnergyMeter 
          title="Solar Panel Output" 
          value={energyData.production} 
          unit="kWh" 
          color="yellow"
          icon={Sun}
        />
        <EnergyMeter 
          title="Home Consumption" 
          value={energyData.consumption} 
          unit="kWh" 
          color="blue"
          icon={Zap}
        />
      </div>

      {/* Recent Activity */}
      <RecentTransactions />
    </div>
  );
};

export default Dashboard;