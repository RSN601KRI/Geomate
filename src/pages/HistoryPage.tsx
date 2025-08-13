import React, { useState, useEffect } from 'react';
import { Clock, Search, Trash2, MapPin } from 'lucide-react';
import { SearchHistory } from '../types/places';

export const HistoryPage: React.FC = () => {
  const [history, setHistory] = useState<SearchHistory[]>([]);

  useEffect(() => {
    // Generate mock history data
    const mockHistory: SearchHistory[] = [
      {
        id: '1',
        query: 'coffee shops',
        category: 'coffee',
        timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
        location: { lat: 40.7128, lng: -74.0060 }
      },
      {
        id: '2',
        query: 'italian restaurants',
        category: 'food',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        location: { lat: 40.7128, lng: -74.0060 }
      },
      {
        id: '3',
        query: 'grocery stores',
        category: 'grocery',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        location: { lat: 40.7128, lng: -74.0060 }
      },
      {
        id: '4',
        query: 'gas stations',
        category: 'gas',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
        location: { lat: 40.7128, lng: -74.0060 }
      },
      {
        id: '5',
        query: 'pharmacies',
        category: 'pharmacy',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
        location: { lat: 40.7128, lng: -74.0060 }
      }
    ];
    setHistory(mockHistory);
  }, []);

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleRemoveItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes} minutes ago`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      const days = Math.floor(diffInMinutes / 1440);
      return `${days} day${days > 1 ? 's' : ''} ago`;
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      coffee: 'from-amber-500 to-orange-500',
      food: 'from-green-500 to-emerald-500',
      grocery: 'from-blue-500 to-cyan-500',
      gas: 'from-red-500 to-pink-500',
      pharmacy: 'from-purple-500 to-violet-500',
      bank: 'from-gray-500 to-slate-500',
      shopping: 'from-indigo-500 to-blue-500',
      entertainment: 'from-pink-500 to-rose-500'
    };
    return colors[category] || 'from-gray-500 to-slate-500';
  };

  return (
    <div className="pt-20 pb-20 md:pb-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Search History
          </h1>
          <p className="text-gray-600">
            Your recent place discoveries and searches
          </p>
        </div>

        {history.length > 0 && (
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Recent Searches
            </h2>
            <button
              onClick={handleClearHistory}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-medium"
            >
              <Trash2 className="w-4 h-4" />
              Clear History
            </button>
          </div>
        )}

        {/* History List */}
        <div className="space-y-4">
          {history.length > 0 ? (
            history.map((item) => (
              <div
                key={item.id}
                className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/90 transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-12 h-12 bg-gradient-to-r ${getCategoryColor(item.category)} rounded-xl flex items-center justify-center`}>
                      <Search className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1 capitalize">
                        {item.query}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{formatTimeAgo(item.timestamp)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>Near your location</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors duration-200 p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <Clock className="w-16 h-16 text-gray-300 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-4">No search history</h3>
              <p className="text-gray-600 mb-6">
                Your search history will appear here as you discover new places.
              </p>
              <a
                href="/discover"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-500 to-purple-500 text-white px-6 py-3 rounded-xl font-medium hover:from-violet-600 hover:to-purple-600 transition-all duration-200"
              >
                <Search className="w-4 h-4" />
                Start Exploring
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};