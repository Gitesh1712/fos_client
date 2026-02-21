import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import CartSummaryPanel from './CartSummaryPanel';

const MobileCartButton = ({ cartItems, onUpdateQuantity, onRemoveItem, userRole, currencySymbol }) => {
  const [isOpen, setIsOpen] = useState(false);

  const totalItems = cartItems?.reduce((sum, item) => sum + item?.quantity, 0);

  if (totalItems === 0) {
    return null;
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-4 w-14 h-14 bg-primary rounded-full shadow-2xl flex items-center justify-center z-40 lg:hidden"
      >
        <Icon name="ShoppingCart" size={24} color="#FFFFFF" />
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
          <span className="text-xs font-bold text-accent-foreground whitespace-nowrap">
            {totalItems}
          </span>
        </div>
      </button>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 lg:hidden" onClick={() => setIsOpen(false)}>
          <div
            className="absolute bottom-0 left-0 right-0 bg-background rounded-t-2xl max-h-[85vh] overflow-hidden animate-slide-up"
            onClick={(e) => e?.stopPropagation()}
          >
            <div className="sticky top-0 bg-card p-4 border-b border-border flex items-center justify-between z-10">
              <h3 className="text-lg font-heading font-semibold text-foreground">
                Your Cart
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-muted transition-base"
              >
                <Icon name="X" size={20} color="var(--color-foreground)" />
              </button>
            </div>
            <div className="overflow-y-auto max-h-[calc(85vh-64px)]">
              <CartSummaryPanel
                cartItems={cartItems}
                onUpdateQuantity={onUpdateQuantity}
                onRemoveItem={onRemoveItem}
                userRole={userRole}
                currencySymbol={currencySymbol}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileCartButton;