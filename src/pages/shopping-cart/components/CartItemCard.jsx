import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CartItemCard = ({ 
  item, 
  onUpdateQuantity, 
  onRemove, 
  currencySymbol,
  isReadOnly = false 
}) => {
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return;
    onUpdateQuantity(item?.id, newQuantity);
  };

  const itemTotal = item?.price * item?.quantity;

  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-sm border border-border transition-base hover:shadow-md">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Item Image */}
        <div className="w-full sm:w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg">
          <Image
            src={item?.image}
            alt={item?.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Item Details */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-1 line-clamp-2">
                {item?.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                <Icon name="Store" size={14} className="inline mr-1" />
                {item?.restaurantName}
              </p>
              {item?.customization && (
                <p className="text-xs text-muted-foreground italic">
                  {item?.customization}
                </p>
              )}
            </div>
            
            {/* Price */}
            <div className="text-right flex-shrink-0">
              <p className="text-lg md:text-xl font-semibold text-foreground whitespace-nowrap">
                {currencySymbol}{itemTotal?.toFixed(2)}
              </p>
              <p className="text-xs text-muted-foreground">
                {currencySymbol}{item?.price?.toFixed(2)} each
              </p>
            </div>
          </div>

          {/* Quantity Controls and Actions */}
          <div className="flex flex-wrap items-center gap-3">
            {!isReadOnly ? (
              <>
                {/* Quantity Controls */}
                <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                  <button
                    onClick={() => handleQuantityChange(item?.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-background transition-base"
                    aria-label="Decrease quantity"
                  >
                    <Icon name="Minus" size={16} />
                  </button>
                  <span className="w-10 text-center font-medium text-foreground">
                    {item?.quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(item?.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-background transition-base"
                    aria-label="Increase quantity"
                  >
                    <Icon name="Plus" size={16} />
                  </button>
                </div>

                {/* Remove Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Trash2"
                  iconPosition="left"
                  onClick={() => onRemove(item?.id)}
                  className="text-error hover:text-error"
                >
                  Remove
                </Button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  Quantity: {item?.quantity}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItemCard;