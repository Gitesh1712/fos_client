import React from 'react';

const RestaurantSkeleton = () => {
  return (
    <div className="bg-card rounded-xl shadow-md overflow-hidden animate-pulse">
      <div className="h-48 md:h-56 lg:h-64 bg-muted"></div>
      <div className="p-4 md:p-5 lg:p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 space-y-2">
            <div className="h-6 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
          </div>
          <div className="h-8 w-12 bg-muted rounded"></div>
        </div>
        <div className="flex items-center gap-4 mb-4">
          <div className="h-4 bg-muted rounded w-20"></div>
          <div className="h-4 bg-muted rounded w-24"></div>
        </div>
        <div className="h-10 bg-muted rounded"></div>
      </div>
    </div>
  );
};

export default RestaurantSkeleton;