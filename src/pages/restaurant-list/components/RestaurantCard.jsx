
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();

  const handleViewMenu = () => {
    localStorage.setItem('selectedRestaurant', JSON.stringify(restaurant));
    navigate('/restaurant-menu');
  };

  return (
    <div className="bg-card rounded-xl shadow-md overflow-hidden transition-spring hover:shadow-xl hover:-translate-y-1">
      
      {/* Restaurant Image */}
      <div className="relative h-48 md:h-56 lg:h-64 overflow-hidden">
        <Image
          src={restaurant?.photo_url}
          alt={restaurant?.restaurant_name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4 md:p-5 lg:p-6">
        
        {/* Name + Rating */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground line-clamp-1">
              {restaurant?.restaurant_name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-1">
              {restaurant?.location}
            </p>
          </div>

          <div className="flex items-center gap-1 bg-success/10 px-2 py-1 rounded-md flex-shrink-0">
            <Icon name="Star" size={14} color="var(--color-success)" />
            <span className="text-sm font-medium text-success">
              {restaurant?.rating}
            </span>
          </div>
        </div>

        {/* Rating count */}
        <p className="text-sm text-muted-foreground mb-4">
          {restaurant?.rating_count} ratings
        </p>

        {/* Action */}
        <Button
          variant="default"
          fullWidth
          iconName="ChevronRight"
          iconPosition="right"
          onClick={handleViewMenu}
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default RestaurantCard;
