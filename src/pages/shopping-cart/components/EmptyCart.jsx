import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyCart = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-24 h-24 md:w-32 md:h-32 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="ShoppingCart" size={48} className="text-muted-foreground" />
        </div>
        
        <h2 className="text-2xl md:text-3xl font-heading font-semibold text-foreground mb-3">
          Your Cart is Empty
        </h2>
        
        <p className="text-sm md:text-base text-muted-foreground mb-8">
          Looks like you haven't added any items to your cart yet.\nExplore our restaurants and discover delicious meals!
        </p>
        
        <Button
          variant="default"
          size="lg"
          iconName="Store"
          iconPosition="left"
          onClick={() => navigate('/restaurant-list')}
          className="mx-auto"
        >
          Browse Restaurants
        </Button>
      </div>
    </div>
  );
};

export default EmptyCart;