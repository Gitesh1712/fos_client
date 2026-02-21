import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import MenuItemCard from './MenuItemCard';

const MenuCategorySection = ({ category, items, onAddToCart, userRole, currencySymbol }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="mb-6 md:mb-8 lg:mb-10">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 md:p-5 lg:p-6 bg-card rounded-lg md:rounded-xl shadow-sm hover:shadow-md transition-base mb-4"
      >
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon 
              name={category === 'Appetizers' ? 'Salad' : category === 'Main Course' ? 'UtensilsCrossed' : category === 'Desserts' ? 'IceCream' : 'Coffee'} 
              size={24} 
              color="var(--color-primary)" 
            />
          </div>
          <div className="text-left">
            <h2 className="text-lg md:text-xl lg:text-2xl font-heading font-semibold text-foreground">
              {category}
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              {items?.length} {items?.length === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>
        <Icon 
          name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
          size={24} 
          color="var(--color-muted-foreground)" 
        />
      </button>
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
          {items?.map((item) => (
            <MenuItemCard
              key={item?.id}
              item={item}
              onAddToCart={onAddToCart}
              userRole={userRole}
              currencySymbol={currencySymbol}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuCategorySection;