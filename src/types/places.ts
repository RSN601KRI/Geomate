export interface Place {
  id: string;
  name: string;
  category: string;
  address: string;
  distance: number;
  rating: number;
  priceLevel: number;
  hours: string;
  phone?: string;
  website?: string;
  description?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  isFavorite?: boolean;
}

export interface Location {
  lat: number;
  lng: number;
}

export interface PlaceCategory {
  id: string;
  name: string;
  icon: string;
  searchTerms: string[];
}

export interface SearchHistory {
  id: string;
  query: string;
  category: string;
  timestamp: Date;
  location: Location;
}