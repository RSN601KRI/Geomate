import { Place } from '../types/places';

export const generateMockPlaces = (userLocation: { lat: number; lng: number }, category: string): Place[] => {
  const baseNames = {
    coffee: ['Brew & Co', 'The Daily Grind', 'Espresso House', 'Bean There', 'Café Luna', 'Steam & Beans'],
    food: ['Bistro 42', 'The Garden Table', 'Fusion Kitchen', 'Local Eats', 'Fresh & Fast', 'Corner Deli'],
    grocery: ['Fresh Market', 'Neighborhood Grocers', 'Green Valley Market', 'City Foods', 'Quick Shop'],
    gas: ['Shell Station', 'BP Express', 'Chevron', 'Exxon Mobile', 'Speedway'],
    pharmacy: ['HealthFirst Pharmacy', 'MediCare Plus', 'Quick Rx', 'Family Pharmacy', 'Wellness Drug Store'],
    bank: ['First National Bank', 'Community Credit Union', 'Metro Bank', 'Financial Plus', 'Trust Bank'],
    shopping: ['City Mall', 'Fashion Plaza', 'Retail Corner', 'The Shopping District', 'Outlet Center'],
    entertainment: ['Starlight Cinema', 'The Grand Theater', 'Movie Palace', 'Entertainment Zone', 'Cinema 12']
  };

  const names = baseNames[category as keyof typeof baseNames] || baseNames.food;
  const descriptions = {
    coffee: ['Artisanal coffee and pastries', 'Premium espresso and light bites', 'Cozy atmosphere with fresh brews'],
    food: ['Farm-to-table dining', 'Contemporary cuisine', 'Comfort food favorites'],
    grocery: ['Fresh produce and groceries', 'Organic and local products', 'Full-service grocery store'],
    gas: ['24/7 fuel and convenience', 'Full-service gas station', 'Quick stop for fuel and snacks'],
    pharmacy: ['Prescription services and health products', 'Full-service pharmacy', 'Health and wellness center'],
    bank: ['Full banking services', 'ATM and financial services', 'Personal and business banking'],
    shopping: ['Variety of retail stores', 'Fashion and lifestyle shopping', 'Department store and specialty shops'],
    entertainment: ['Latest movies and entertainment', 'Family-friendly entertainment', 'Premium viewing experience']
  };

  const categoryDescriptions = descriptions[category as keyof typeof descriptions] || descriptions.food;

  return names.slice(0, 5).map((name, index) => ({
    id: `${category}-${index}`,
    name,
    category: category.charAt(0).toUpperCase() + category.slice(1),
    address: `${100 + index * 50} ${['Main St', 'Oak Ave', 'Park Blvd', 'First St', 'Broadway'][index]}`,
    distance: Math.round((Math.random() * 2 + 0.1) * 100) / 100, // 0.1 to 2.1 miles
    rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10, // 3.5 to 5.0
    priceLevel: Math.floor(Math.random() * 4) + 1, // 1 to 4
    hours: Math.random() > 0.3 ? 'Open now' : 'Closes at 9:00 PM',
    phone: `(555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
    description: categoryDescriptions[index % categoryDescriptions.length],
    coordinates: {
      lat: userLocation.lat + (Math.random() - 0.5) * 0.02,
      lng: userLocation.lng + (Math.random() - 0.5) * 0.02
    }
  }));
};