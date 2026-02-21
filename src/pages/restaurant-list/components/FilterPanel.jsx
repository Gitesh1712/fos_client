import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const FilterPanel = ({
  selectedCuisine,
  setSelectedCuisine,
  selectedPriceRange,
  setSelectedPriceRange,
  selectedRating,
  setSelectedRating,
  selectedDeliveryTime,
  setSelectedDeliveryTime,
  sortBy,
  setSortBy,
  onClearFilters,
  activeFiltersCount
}) => {
  const cuisineOptions = [
    { value: 'all', label: 'All Cuisines' },
    { value: 'indian', label: 'Indian' },
    { value: 'chinese', label: 'Chinese' },
    { value: 'italian', label: 'Italian' },
    { value: 'mexican', label: 'Mexican' },
    { value: 'american', label: 'American' },
    { value: 'thai', label: 'Thai' },
    { value: 'japanese', label: 'Japanese' }
  ];

  const priceRangeOptions = [
    { value: 'all', label: 'All Prices' },
    { value: 'budget', label: 'Budget Friendly' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'premium', label: 'Premium' }
  ];

  const ratingOptions = [
    { value: 'all', label: 'All Ratings' },
    { value: '4.5', label: '4.5+ Stars' },
    { value: '4.0', label: '4.0+ Stars' },
    { value: '3.5', label: '3.5+ Stars' }
  ];

  const deliveryTimeOptions = [
    { value: 'all', label: 'Any Time' },
    { value: '30', label: 'Under 30 min' },
    { value: '45', label: 'Under 45 min' },
    { value: '60', label: 'Under 60 min' }
  ];

  const sortOptions = [
    { value: 'popularity', label: 'Popularity' },
    { value: 'rating', label: 'Rating: High to Low' },
    { value: 'deliveryTime', label: 'Delivery Time' },
    { value: 'minOrder', label: 'Min Order: Low to High' }
  ];

  return (
    <div className="bg-card rounded-xl shadow-md p-4 md:p-5 lg:p-6">
      <div className="flex items-center justify-between mb-4 md:mb-5 lg:mb-6">
        <div className="flex items-center gap-2">
          <Icon name="SlidersHorizontal" size={20} color="var(--color-primary)" />
          <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
            Filters
          </h2>
          {activeFiltersCount > 0 && (
            <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            iconPosition="left"
            onClick={onClearFilters}
          >
            Clear All
          </Button>
        )}
      </div>

      <div className="space-y-4">
        <Select
          label="Cuisine Type"
          options={cuisineOptions}
          value={selectedCuisine}
          onChange={setSelectedCuisine}
        />

        <Select
          label="Price Range"
          options={priceRangeOptions}
          value={selectedPriceRange}
          onChange={setSelectedPriceRange}
        />

        <Select
          label="Minimum Rating"
          options={ratingOptions}
          value={selectedRating}
          onChange={setSelectedRating}
        />

        <Select
          label="Delivery Time"
          options={deliveryTimeOptions}
          value={selectedDeliveryTime}
          onChange={setSelectedDeliveryTime}
        />

        <div className="pt-4 border-t border-border">
          <Select
            label="Sort By"
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
          />
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;