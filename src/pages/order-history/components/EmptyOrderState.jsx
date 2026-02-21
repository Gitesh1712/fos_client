import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { useNavigate } from 'react-router-dom';

const EmptyOrderState = ({ hasFilters, onResetFilters }) => {
  const navigate = useNavigate();

  if (hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center py-12 md:py-16 px-4">
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-muted flex items-center justify-center mb-6">
          <Icon name="Search" size={40} className="text-muted-foreground" />
        </div>
        <h3 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-3 text-center">
          No Orders Found
        </h3>
        <p className="text-sm md:text-base text-muted-foreground mb-6 text-center max-w-md">
          We couldn't find any orders matching your filters. Try adjusting your search criteria.
        </p>
        <Button
          variant="outline"
          onClick={onResetFilters}
          iconName="RotateCcw"
          iconPosition="left"
        >
          Clear Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-16 px-4">
      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-muted flex items-center justify-center mb-6">
        <Icon name="Package" size={40} className="text-muted-foreground" />
      </div>
      <h3 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-3 text-center">
        No Orders Yet
      </h3>
      <p className="text-sm md:text-base text-muted-foreground mb-6 text-center max-w-md">
        You haven't placed any orders yet. Start exploring restaurants and place your first order!
      </p>
      <Button
        variant="default"
        onClick={() => navigate('/restaurant-list')}
        iconName="Store"
        iconPosition="left"
      >
        Browse Restaurants
      </Button>
    </div>
  );
};

export default EmptyOrderState;