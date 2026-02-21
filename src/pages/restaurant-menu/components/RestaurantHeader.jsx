import React from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RestaurantHeader = ({ restaurant, currencySymbol }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-card rounded-lg md:rounded-xl lg:rounded-2xl shadow-md overflow-hidden mb-6 md:mb-8 lg:mb-10">
      <div className="relative w-full h-48 md:h-64 lg:h-80 overflow-hidden">
        <Image
          src={restaurant?.image}
          alt={restaurant?.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <Button
          variant="ghost"
          size="icon"
          iconName="ArrowLeft"
          onClick={() => navigate('/restaurant-list')}
          className="absolute top-4 left-4 bg-white/90 hover:bg-white"
        />
      </div>
      <div className="p-4 md:p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 md:gap-6">
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2 md:mb-3">
              {restaurant?.name}
            </h1>
            <p className="text-sm md:text-base lg:text-lg text-muted-foreground mb-3 md:mb-4">
              {restaurant?.cuisine}
            </p>

            <div className="flex flex-wrap items-center gap-3 md:gap-4 lg:gap-6 mb-4 md:mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                  <Icon name="Star" size={20} color="var(--color-warning)" />
                </div>
                <div>
                  <p className="text-base md:text-lg font-semibold text-foreground whitespace-nowrap">
                    {restaurant?.rating}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    {restaurant?.reviews} reviews
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon name="Clock" size={20} color="var(--color-primary)" />
                </div>
                <div>
                  <p className="text-base md:text-lg font-semibold text-foreground whitespace-nowrap">
                    {restaurant?.deliveryTime}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    Delivery time
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <Icon name="Bike" size={20} color="var(--color-success)" />
                </div>
                <div>
                  <p className="text-base md:text-lg font-semibold text-foreground whitespace-nowrap">
                    {currencySymbol}{restaurant?.deliveryFee}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    Delivery fee
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 md:gap-3">
              {restaurant?.features?.map((feature, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 md:px-4 md:py-2 bg-muted rounded-full text-xs md:text-sm font-medium text-foreground"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:w-80 p-4 md:p-5 lg:p-6 bg-muted rounded-lg md:rounded-xl">
            <div className="flex items-center gap-3 mb-3 md:mb-4">
              <Icon name="MapPin" size={20} color="var(--color-primary)" />
              <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
                Location
              </h3>
            </div>
            <p className="text-sm md:text-base text-muted-foreground mb-3 md:mb-4">
              {restaurant?.address}
            </p>
            <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
              <Icon name="Phone" size={16} />
              <span>{restaurant?.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantHeader;