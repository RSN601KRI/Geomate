import React from 'react';
import { MapPin, Clock, Phone, Star, DollarSign, ExternalLink, Heart, Trash2 } from 'lucide-react';
import { Place } from '../types/places';

interface PlaceCardProps {
  place: Place;
  onGetDirections: (place: Place) => void;
  onCall: (place: Place) => void;
  onToggleFavorite?: (place: Place) => void;
  showRemove?: boolean;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({ 
  place, 
  onGetDirections, 
  onCall, 
  onToggleFavorite,
  showRemove = false 
}) => {
  const renderPriceLevel = (level: number) => {
    return Array.from({ length: 4 }, (_, i) => (
      <DollarSign
        key={i}
        className={`w-3 h-3 ${i < level ? 'text-green-500' : 'text-gray-300'}`}
      />
    ));
  };

  const renderRating = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) 
            ? 'text-yellow-400 fill-current' 
            : i < rating 
            ? 'text-yellow-400 fill-current opacity-50' 
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/90 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{place.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{place.category}</p>
          {place.description && (
            <p className="text-sm text-gray-500 mb-3">{place.description}</p>
          )}
        </div>
        <div className="flex items-center gap-1 ml-4">
          {renderPriceLevel(place.priceLevel)}
          {onToggleFavorite && (
            <button
              onClick={() => onToggleFavorite(place)}
              className="ml-2 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              {showRemove ? (
                <Trash2 className="w-5 h-5 text-red-500" />
              ) : (
                <Heart 
                  className={`w-5 h-5 ${
                    place.isFavorite 
                      ? 'text-red-500 fill-current' 
                      : 'text-gray-400 hover:text-red-500'
                  }`} 
                />
              )}
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1">
          {renderRating(place.rating)}
          <span className="text-sm font-medium text-gray-700 ml-1">{place.rating}</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{place.distance} mi</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{place.hours}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-600">{place.address}</p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => onGetDirections(place)}
          className="flex-1 bg-gradient-to-r from-violet-500 to-purple-500 text-white text-sm font-medium py-2 px-4 rounded-xl hover:from-violet-600 hover:to-purple-600 transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
        >
          <ExternalLink className="w-4 h-4" />
          Directions
        </button>
        {place.phone && (
          <button
            onClick={() => onCall(place)}
            className="bg-white/60 backdrop-blur-sm border border-white/20 text-gray-700 text-sm font-medium py-2 px-4 rounded-xl hover:bg-white/80 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            Call
          </button>
        )}
      </div>
    </div>
  );
};