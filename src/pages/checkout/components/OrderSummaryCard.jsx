import React from 'react';
import Image from '../../../components/AppImage';


const OrderSummaryCard = ({ items, currencySymbol }) => {
  const calculateSubtotal = () => {
    return items?.reduce((sum, item) => sum + (item?.price * item?.quantity), 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.05; // 5% tax
  };

  const calculateDeliveryFee = () => {
    return 50; // Fixed delivery fee
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax() + calculateDeliveryFee();
  };

  return (
    <div className="bg-card rounded-xl shadow-md p-4 md:p-6 lg:p-8">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground mb-4 md:mb-6">
        Order Summary
      </h2>
      <div className="space-y-4 mb-6">
        {items?.map((item) => (
          <div key={item?.id} className="flex gap-3 md:gap-4 pb-4 border-b border-border last:border-0">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={item?.image}
                alt={item?.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm md:text-base font-medium text-foreground line-clamp-1 mb-1">
                {item?.name}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground mb-2">
                Qty: {item?.quantity}
              </p>
              <p className="text-sm md:text-base font-semibold text-foreground whitespace-nowrap">
                {currencySymbol}{(item?.price * item?.quantity)?.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-3 pt-4 border-t border-border">
        <div className="flex justify-between text-sm md:text-base text-muted-foreground">
          <span>Subtotal</span>
          <span className="whitespace-nowrap">{currencySymbol}{calculateSubtotal()?.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm md:text-base text-muted-foreground">
          <span>Tax (5%)</span>
          <span className="whitespace-nowrap">{currencySymbol}{calculateTax()?.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm md:text-base text-muted-foreground">
          <span>Delivery Fee</span>
          <span className="whitespace-nowrap">{currencySymbol}{calculateDeliveryFee()?.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg md:text-xl font-heading font-semibold text-foreground pt-3 border-t border-border">
          <span>Total</span>
          <span className="whitespace-nowrap">{currencySymbol}{calculateTotal()?.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummaryCard;