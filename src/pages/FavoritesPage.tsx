import React, { useState, useEffect } from 'react';
import { Heart, Search, Trash2 } from 'lucide-react';
import { PlaceCard } from '../components/PlaceCard';
import { Place } from '../types/places';

export const FavoritesPage: React.FC = () => {
  const [favorites, setFavorites] = useState<Place[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(savedFavorites);
  }, []);

  const handleGetDirections = (place: Place) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${place.coordinates.lat},${place.coordinates.lng}`;
    window.open(url, '_blank');
  };

  const handleCall = (place: Place) => {
    if (place.phone) {
      window.location.href = `tel:${place.phone}`;
    }
  };

  const handleRemoveFavorite = (place: Place) => {
    const updatedFavorites = favorites.filter(f => f.id !== place.id);
    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  };

  const handleClearAll = () => {
    setFavorites([]);
    localStorage.removeItem('favorites');
  };

  const filteredFavorites = favorites.filter(place =>
    place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-20 pb-20 md:pb-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-white fill-current" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Your Favorite Places
          </h1>
          <p className="text-gray-600">
            Quick access to all your saved locations
          </p>
        </div>

        {favorites.length > 0 && (
          <>
            {/* Search */}
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search favorites..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-gray-900 placeholder-gray-500"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {searchQuery ? `Search Results` : `${favorites.length} Saved Places`}
              </h2>
              {favorites.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear All
                </button>
              )}
            </div>
          </>
        )}

        {/* Favorites List */}
        <div className="space-y-6">
          {filteredFavorites.length > 0 ? (
            filteredFavorites.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onGetDirections={handleGetDirections}
                onCall={handleCall}
                onToggleFavorite={handleRemoveFavorite}
                showRemove
              />
            ))
          ) : favorites.length > 0 ? (
            <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No matches found</h3>
              <p className="text-gray-600">
                Try adjusting your search terms.
              </p>
            </div>
          ) : (
            <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <Heart className="w-16 h-16 text-gray-300 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-4">No favorites yet</h3>
              <p className="text-gray-600 mb-6">
                Start exploring and save places you love for quick access later.
              </p>
              <a
                href="/discover"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-500 to-purple-500 text-white px-6 py-3 rounded-xl font-medium hover:from-violet-600 hover:to-purple-600 transition-all duration-200"
              >
                <Search className="w-4 h-4" />
                Discover Places
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};