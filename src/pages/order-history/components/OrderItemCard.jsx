import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const OrderItemCard = ({ item, currencySymbol }) => {
  return (
    <div className="flex items-start gap-3 md:gap-4 p-3 md:p-4 bg-muted/30 rounded-lg transition-base hover:bg-muted/50">
      <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden bg-card">
        <Image
          src={item?.image}
          alt={item?.imageAlt}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-foreground text-sm md:text-base mb-1 line-clamp-1">
          {item?.name}
        </h4>
        
        {item?.customizations && item?.customizations?.length > 0 && (
          <p className="text-xs md:text-sm text-muted-foreground mb-2 line-clamp-2">
            {item?.customizations?.join(', ')}
          </p>
        )}
        
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
            <Icon name="X" size={14} className="opacity-60" />
            <span>{item?.quantity}</span>
          </div>
          
          <p className="font-semibold text-foreground text-sm md:text-base whitespace-nowrap">
            {currencySymbol}{item?.price?.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderItemCard;