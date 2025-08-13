import React from 'react';

export const LoadingPlaces: React.FC = () => {
  return (
    <div className="space-y-4">
      {[...Array(3)].map((_, index) => (
        <div key={index} className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 animate-pulse">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
            </div>
            <div className="flex gap-1 ml-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-3 h-3 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-4 h-4 bg-gray-200 rounded"></div>
              ))}
            </div>
            <div className="h-4 bg-gray-200 rounded w-16"></div>
            <div className="h-4 bg-gray-200 rounded w-20"></div>
          </div>

          <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>

          <div className="flex gap-3">
            <div className="flex-1 h-10 bg-gray-200 rounded-xl"></div>
            <div className="h-10 w-20 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      ))}
    </div>
  );
};