import { PlaceCategory } from '../types/places';

export const placeCategories: PlaceCategory[] = [
  {
    id: 'coffee',
    name: 'Coffee',
    icon: 'Coffee',
    searchTerms: ['coffee shop', 'cafe', 'espresso', 'latte']
  },
  {
    id: 'food',
    name: 'Food',
    icon: 'UtensilsCrossed',
    searchTerms: ['restaurant', 'dining', 'food', 'eatery']
  },
  {
    id: 'grocery',
    name: 'Grocery',
    icon: 'ShoppingCart',
    searchTerms: ['grocery store', 'supermarket', 'market', 'food store']
  },
  {
    id: 'gas',
    name: 'Gas',
    icon: 'Fuel',
    searchTerms: ['gas station', 'fuel', 'petrol station']
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    icon: 'Pill',
    searchTerms: ['pharmacy', 'drugstore', 'medical']
  },
  {
    id: 'bank',
    name: 'Bank',
    icon: 'Building',
    searchTerms: ['bank', 'atm', 'financial']
  },
  {
    id: 'shopping',
    name: 'Shopping',
    icon: 'Store',
    searchTerms: ['shopping center', 'mall', 'retail', 'store']
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    icon: 'Film',
    searchTerms: ['movie theater', 'cinema', 'entertainment', 'theater']
  }
];