import React from 'react';
import Icon from '../../../components/AppIcon';

const OrderSummary = ({ 
  subtotal, 
  deliveryCharges, 
  taxes, 
  discount, 
  total, 
  currencySymbol 
}) => {
  const summaryItems = [
    { label: 'Subtotal', value: subtotal, icon: 'Receipt' },
    { label: 'Delivery Charges', value: deliveryCharges, icon: 'Truck' },
    { label: 'Taxes & Fees', value: taxes, icon: 'FileText' }
  ];

  if (discount > 0) {
    summaryItems?.push({ 
      label: 'Discount Applied', 
      value: -discount, 
      icon: 'Tag',
      isDiscount: true 
    });
  }

  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-md border border-border">
      <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-4 md:mb-6">
        Order Summary
      </h2>
      <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
        {summaryItems?.map((item, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between text-sm md:text-base"
          >
            <div className="flex items-center gap-2 text-muted-foreground">
              <Icon name={item?.icon} size={16} />
              <span>{item?.label}</span>
            </div>
            <span 
              className={`font-medium whitespace-nowrap ${
                item?.isDiscount ? 'text-success' : 'text-foreground'
              }`}
            >
              {item?.isDiscount && '- '}
              {currencySymbol}{Math.abs(item?.value)?.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-border pt-4">
        <div className="flex items-center justify-between">
          <span className="text-lg md:text-xl font-heading font-semibold text-foreground">
            Total Amount
          </span>
          <span className="text-xl md:text-2xl font-heading font-bold text-primary whitespace-nowrap">
            {currencySymbol}{total?.toFixed(2)}
          </span>
        </div>
      </div>
      {/* Estimated Delivery Time */}
      <div className="mt-4 md:mt-6 p-3 md:p-4 bg-muted rounded-lg">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Icon name="Clock" size={20} className="text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground mb-1">
              Estimated Delivery
            </p>
            <p className="text-xs md:text-sm text-muted-foreground">
              30-45 minutes after order confirmation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;