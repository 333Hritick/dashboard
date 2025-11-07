import React from 'react';
import { User, MapPin, Zap, Award, Settings, Shield, Leaf } from 'lucide-react';

interface ProfileProps {
  userType: string;
  setUserType: (type: string) => void;
}

const Profile: React.FC<ProfileProps> = ({ userType, setUserType }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Profile & Settings</h2>
        <p className="text-gray-600">
          Manage your energy profile and platform preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Profile */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center space-x-4 mb-6">
            <div className="bg-gradient-to-r from-green-500 to-blue-500 p-3 rounded-full">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">John Doe</h3>
              <p className="text-gray-600">Renewable Energy {userType === 'producer' ? 'Producer' : 'Consumer'}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">Green Valley District, Solar City</span>
            </div>
            <div className="flex items-center space-x-3">
              <Zap className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">25 kW Solar Panel System</span>
            </div>
            <div className="flex items-center space-x-3">
              <Award className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">Verified Green Energy Producer</span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">Account Type</h4>
            <div className="space-y-2">
              <label className="flex items-center space-x-3">
                <input
                  type="radio"
                  value="producer"
                  checked={userType === 'producer'}
                  onChange={(e) => setUserType(e.target.value)}
                  className="text-green-600"
                />
                <span className="text-gray-700">Energy Producer</span>
              </label>
              <label className="flex items-center space-x-3">
                <input
                  type="radio"
                  value="consumer"
                  checked={userType === 'consumer'}
                  onChange={(e) => setUserType(e.target.value)}
                  className="text-green-600"
                />
                <span className="text-gray-700">Energy Consumer</span>
              </label>
            </div>
          </div>
        </div>

        {/* Stats & Achievements */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Impact</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Leaf className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-medium text-green-800">Carbon Saved</p>
                  <p className="text-sm text-green-600">This year</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-green-600">1.2 tons</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Zap className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-medium text-blue-800">Energy Traded</p>
                  <p className="text-sm text-blue-600">Total</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-blue-600">456 kWh</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Award className="w-6 h-6 text-purple-600" />
                <div>
                  <p className="font-medium text-purple-800">Community Rank</p>
                  <p className="text-sm text-purple-600">Top contributor</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-purple-600">#12</span>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold text-gray-800 mb-3">Achievements</h4>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <Award className="w-6 h-6 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs text-yellow-800">First Trade</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <Leaf className="w-6 h-6 text-green-600 mx-auto mb-1" />
                <p className="text-xs text-green-800">Eco Warrior</p>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                <p className="text-xs text-blue-800">Verified</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Settings className="w-6 h-6 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-800">Platform Settings</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-800 mb-3">Trading Preferences</h4>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span className="text-gray-700">Auto-trading</span>
                <input type="checkbox" className="text-green-600" defaultChecked />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-gray-700">Price alerts</span>
                <input type="checkbox" className="text-green-600" defaultChecked />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-gray-700">Community updates</span>
                <input type="checkbox" className="text-green-600" />
              </label>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-800 mb-3">Security</h4>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                Change Password
              </button>
              <button className="w-full text-left px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                Two-Factor Authentication
              </button>
              <button className="w-full text-left px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                Blockchain Verification
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-green-600 hover:to-blue-600 transition-all duration-200">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;