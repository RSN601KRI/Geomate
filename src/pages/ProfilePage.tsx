import React, { useState } from 'react';
import { User, MapPin, Settings, Bell, Shield, Globe, Heart, Clock, Star } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [locationSharing, setLocationSharing] = useState(true);

  const stats = [
    { icon: MapPin, label: 'Places Discovered', value: '127' },
    { icon: Heart, label: 'Favorites Saved', value: '23' },
    { icon: Clock, label: 'Recent Searches', value: '45' },
    { icon: Star, label: 'Reviews Given', value: '8' }
  ];

  const preferences = [
    {
      icon: Bell,
      title: 'Push Notifications',
      description: 'Get notified about new places and updates',
      enabled: notifications,
      onChange: setNotifications
    },
    {
      icon: MapPin,
      title: 'Location Sharing',
      description: 'Allow location access for better recommendations',
      enabled: locationSharing,
      onChange: setLocationSharing
    }
  ];

  return (
    <div className="pt-20 pb-20 md:pb-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Your Profile
          </h1>
          <p className="text-gray-600">
            Manage your account and preferences
          </p>
        </div>

        {/* User Info */}
        <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Explorer User</h2>
              <p className="text-gray-600">Member since January 2025</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-4 bg-gray-50/50 rounded-xl">
                <stat.icon className="w-6 h-6 text-violet-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Settings className="w-5 h-5 text-gray-700" />
            <h3 className="text-lg font-semibold text-gray-900">Preferences</h3>
          </div>

          <div className="space-y-4">
            {preferences.map((pref, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl">
                <div className="flex items-center gap-3">
                  <pref.icon className="w-5 h-5 text-gray-600" />
                  <div>
                    <h4 className="font-medium text-gray-900">{pref.title}</h4>
                    <p className="text-sm text-gray-600">{pref.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => pref.onChange(!pref.enabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                    pref.enabled ? 'bg-violet-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      pref.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy & Security */}
        <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="w-5 h-5 text-gray-700" />
            <h3 className="text-lg font-semibold text-gray-900">Privacy & Security</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-gray-600" />
                <div>
                  <h4 className="font-medium text-gray-900">Data Privacy</h4>
                  <p className="text-sm text-gray-600">Your location data is never stored permanently</p>
                </div>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-600" />
                <div>
                  <h4 className="font-medium text-gray-900">Secure Connection</h4>
                  <p className="text-sm text-gray-600">All data is encrypted in transit</p>
                </div>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-4">
          <button className="w-full bg-gradient-to-r from-violet-500 to-purple-500 text-white py-3 px-6 rounded-xl font-medium hover:from-violet-600 hover:to-purple-600 transition-all duration-200">
            Save Changes
          </button>
          
          <button className="w-full bg-white/80 backdrop-blur-sm border border-white/20 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-white/90 transition-all duration-200">
            Export Data
          </button>
        </div>
      </div>
    </div>
  );
};