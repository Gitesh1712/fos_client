import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ onClearFilters }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-16 lg:py-20 px-4">
      <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-muted rounded-full flex items-center justify-center mb-4 md:mb-5 lg:mb-6">
        <Icon name="SearchX" size={40} className="text-muted-foreground" />
      </div>
      <h3 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground mb-2 text-center">
        No Restaurants Found
      </h3>
      <p className="text-sm md:text-base text-muted-foreground mb-6 md:mb-7 lg:mb-8 text-center max-w-md">
        We couldn't find any restaurants matching your search criteria. Try adjusting your filters or search terms.
      </p>
      <Button
        variant="default"
        iconName="RotateCcw"
        iconPosition="left"
        onClick={onClearFilters}
      >
        Clear All Filters
      </Button>
    </div>
  );
};

export default EmptyState;