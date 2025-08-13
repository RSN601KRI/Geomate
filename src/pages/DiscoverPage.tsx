import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useGeolocation } from '../hooks/useGeolocation';
import { LocationPermission } from '../components/LocationPermission';
import { CategorySelector } from '../components/CategorySelector';
import { PlaceCard } from '../components/PlaceCard';
import { LoadingPlaces } from '../components/LoadingPlaces';
import { placeCategories } from '../data/categories';
import { generateMockPlaces } from '../data/mockPlaces';
import { Place } from '../types/places';

export const DiscoverPage: React.FC = () => {
  const { location, loading: locationLoading, error: locationError, requestLocation } = useGeolocation();
  const [selectedCategory, setSelectedCategory] = useState('coffee');
  const [places, setPlaces] = useState<Place[]>([]);
  const [placesLoading, setPlacesLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (location) {
      setPlacesLoading(true);
      const timer = setTimeout(() => {
        const mockPlaces = generateMockPlaces(location, selectedCategory);
        setPlaces(mockPlaces);
        setPlacesLoading(false);
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [location, selectedCategory]);

  const handleGetDirections = (place: Place) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${place.coordinates.lat},${place.coordinates.lng}`;
    window.open(url, '_blank');
  };

  const handleCall = (place: Place) => {
    if (place.phone) {
      window.location.href = `tel:${place.phone}`;
    }
  };

  const handleToggleFavorite = (place: Place) => {
    setPlaces(prev => prev.map(p => 
      p.id === place.id ? { ...p, isFavorite: !p.isFavorite } : p
    ));
    
    // Save to localStorage
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const existingIndex = favorites.findIndex((f: Place) => f.id === place.id);
    
    if (existingIndex >= 0) {
      favorites.splice(existingIndex, 1);
    } else {
      favorites.push({ ...place, isFavorite: true });
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchQuery('');
  };

  const filteredPlaces = places.filter(place =>
    place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!location || locationError) {
    return (
      <div className="pt-16">
        <LocationPermission 
          onRequestLocation={requestLocation}
          loading={locationLoading}
          error={locationError}
        />
      </div>
    );
  }

  return (
    <div className="pt-20 pb-20 md:pb-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Discover Places Near You
          </h1>
          <p className="text-gray-600">
            Find the best spots in your neighborhood
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search places..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-gray-900 placeholder-gray-500"
          />
        </div>

        {/* Category Selector */}
        <CategorySelector
          categories={placeCategories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
        />

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {searchQuery ? `Search Results` : `${placeCategories.find(c => c.id === selectedCategory)?.name} Nearby`}
          </h2>
          <span className="text-sm text-gray-600">
            {filteredPlaces.length} places found
          </span>
        </div>

        {/* Places List */}
        <div className="space-y-6">
          {placesLoading ? (
            <LoadingPlaces />
          ) : filteredPlaces.length > 0 ? (
            filteredPlaces.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onGetDirections={handleGetDirections}
                onCall={handleCall}
                onToggleFavorite={handleToggleFavorite}
              />
            ))
          ) : (
            <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No places found</h3>
              <p className="text-gray-600">
                Try adjusting your search or selecting a different category.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};