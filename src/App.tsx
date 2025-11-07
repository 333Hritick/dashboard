import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Zap, Battery } from 'lucide-react';
import Dashboard from './components/Dashboard';
import EnergyTrading from './components/EnergyTrading';
import Analytics from './components/Analytics';
import Profile from './components/Profile';
import Navigation from './components/Navigation';

function App() {
  const [userType, setUserType] = useState('producer');
  const [energyData, setEnergyData] = useState({
    production: 45.2,
    consumption: 32.8,
    surplus: 12.4,
    credits: 156.80
  });

  useEffect(() => {
  const socket = new WebSocket("ws://localhost:8000/ws/energy/");

  socket.onopen = () => {
    console.log("✅ Connected to Django WebSocket");
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    setEnergyData(data);
  };

  socket.onclose = () => {
    console.log("❌ Disconnected from WebSocket");
  };

  socket.onerror = (error) => {
    console.error("WebSocket Error:", error);
  };

  return () => socket.close();
}, []);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-yellow-50">
        <header className="bg-white shadow-lg border-b border-green-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-lg">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    EcoEnergyTrade
                  </h1>
                  <p className="text-sm text-gray-500">Sustainable Energy Marketplace</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm text-gray-500">Energy Credits</p>
                  <p className="text-lg font-semibold text-green-600">
                    ${energyData.credits.toFixed(2)}
                  </p>
                </div>
                <div className="bg-green-100 p-2 rounded-full">
                  <Battery className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <Navigation />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" />} />
                <Route path="/dashboard" element={<Dashboard energyData={energyData} userType={userType} />} />
                <Route path="/trading" element={<EnergyTrading energyData={energyData} userType={userType} />} />
                <Route path="/analytics" element={<Analytics energyData={energyData} />} />
                <Route path="/profile" element={<Profile userType={userType} setUserType={setUserType} />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
