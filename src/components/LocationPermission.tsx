import React from 'react';
import { MapPin, RefreshCw } from 'lucide-react';

interface LocationPermissionProps {
  onRequestLocation: () => void;
  loading: boolean;
  error: string | null;
}

export const LocationPermission: React.FC<LocationPermissionProps> = ({
  onRequestLocation,
  loading,
  error
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="glass rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <MapPin className="w-8 h-8 text-white" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Find Places Near You
        </h1>
        
        <p className="text-gray-600 mb-8">
          We need access to your location to show you the best places nearby. 
          Your location data stays on your device and is never stored.
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        <button
          onClick={onRequestLocation}
          disabled={loading}
          className="w-full bg-gradient-to-r from-violet-500 to-purple-500 text-white font-semibold py-3 px-6 rounded-xl hover:from-violet-600 hover:to-purple-600 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              Getting Location...
            </>
          ) : (
            <>
              <MapPin className="w-5 h-5" />
              Enable Location
            </>
          )}
        </button>

        <p className="text-xs text-gray-500 mt-4">
          Powered by location services for the best experience
        </p>
      </div>
    </div>
  );
};