import React from 'react';
import * as Icons from 'lucide-react';
import { PlaceCategory } from '../types/places';

interface CategorySelectorProps {
  categories: PlaceCategory[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  categories,
  selectedCategory,
  onSelectCategory
}) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-4 mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">What are you looking for?</h3>
      <div className="grid grid-cols-4 gap-3">
        {categories.map((category) => {
          const IconComponent = Icons[category.icon as keyof typeof Icons] as React.ComponentType<any>;
          const isSelected = selectedCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`flex flex-col items-center p-3 rounded-xl transition-all duration-200 ${
                isSelected
                  ? 'bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg transform scale-105'
                  : 'bg-white/60 backdrop-blur-sm text-gray-600 hover:bg-white/80 hover:scale-105'
              }`}
            >
              <IconComponent className="w-6 h-6 mb-2" />
              <span className="text-xs font-medium">{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};