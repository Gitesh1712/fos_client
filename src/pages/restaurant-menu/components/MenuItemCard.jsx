import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MenuItemCard = ({ item, onAddToCart, userRole, currencySymbol }) => {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    onAddToCart(item, quantity);
    setTimeout(() => {
      setIsAdding(false);
      setQuantity(1);
    }, 500);
  };

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  return (
    <div className="bg-card rounded-lg md:rounded-xl shadow-sm hover:shadow-lg transition-base overflow-hidden w-full min-w-0">
      <div className="relative w-full h-48 md:h-56 lg:h-64 overflow-hidden">
        <Image
          src={item?.image}
          alt={item?.imageAlt}
          className="w-full h-full object-cover"
        />
        {item?.isVegetarian && (
          <div className="absolute top-3 left-3 w-6 h-6 md:w-7 md:h-7 border-2 border-success flex items-center justify-center bg-white rounded">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-success"></div>
          </div>
        )}
        {item?.isSpicy && (
          <div className="absolute top-3 right-3 px-2 py-1 bg-error/90 rounded-md flex items-center gap-1">
            <Icon name="Flame" size={14} color="#FFFFFF" />
            <span className="text-xs font-medium text-white">Spicy</span>
          </div>
        )}
      </div>
      <div className="p-4 md:p-5 lg:p-6">
        <div className="mb-3 md:mb-4">
          <h3 className="text-base md:text-lg lg:text-xl font-heading font-semibold text-foreground mb-2 line-clamp-1">
            {item?.name}
          </h3>
          <p className="text-sm md:text-base text-muted-foreground line-clamp-2 mb-3">
            {item?.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xl md:text-2xl lg:text-3xl font-heading font-bold text-primary whitespace-nowrap">
              {currencySymbol}{item?.price?.toLocaleString()}
            </span>
            {item?.rating && (
              <div className="flex items-center gap-1 px-2 py-1 bg-warning/10 rounded-md">
                <Icon name="Star" size={14} color="var(--color-warning)" />
                <span className="text-sm font-medium text-warning">{item?.rating}</span>
              </div>
            )}
          </div>
        </div>

        {item?.customizations && item?.customizations?.length > 0 && (
          <div className="mb-3 md:mb-4 p-3 bg-muted rounded-lg">
            <p className="text-xs md:text-sm text-muted-foreground mb-2 flex items-center gap-2">
              <Icon name="Settings2" size={14} />
              Customizations available
            </p>
            <div className="flex flex-wrap gap-2">
              {item?.customizations?.map((custom, index) => (
                <span key={index} className="text-xs px-2 py-1 bg-background rounded-md text-foreground">
                  {custom}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 md:gap-4">
          <div className="flex items-center gap-2 md:gap-3 bg-muted rounded-lg p-1">
            <button
              onClick={decrementQuantity}
              disabled={quantity <= 1}
              className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-md bg-background hover:bg-primary/10 disabled:opacity-50 disabled:cursor-not-allowed transition-base"
            >
              <Icon name="Minus" size={16} color="var(--color-foreground)" />
            </button>
            <span className="text-base md:text-lg font-semibold text-foreground min-w-[2rem] text-center whitespace-nowrap">
              {quantity}
            </span>
            <button
              onClick={incrementQuantity}
              className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-md bg-background hover:bg-primary/10 transition-base"
            >
              <Icon name="Plus" size={16} color="var(--color-foreground)" />
            </button>
          </div>

          <Button
            variant="default"
            size="default"
            fullWidth
            iconName={isAdding ? 'Check' : 'ShoppingCart'}
            iconPosition="left"
            onClick={handleAddToCart}
            disabled={isAdding}
            className="flex-1"
          >
            {isAdding ? 'Added!' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;