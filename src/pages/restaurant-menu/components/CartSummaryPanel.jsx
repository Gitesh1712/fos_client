import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CartSummaryPanel = ({ cartItems, onUpdateQuantity, onRemoveItem, userRole, currencySymbol }) => {
  const navigate = useNavigate();

  const calculateSubtotal = () => {
    return cartItems?.reduce((total, item) => total + (item?.price * item?.quantity), 0);
  };

  const subtotal = calculateSubtotal();
  const deliveryFee = subtotal > 0 ? 50 : 0;
  const tax = subtotal * 0.05;
  const total = subtotal + deliveryFee + tax;

  const canCheckout = userRole === 'admin' || userRole === 'manager';

  if (cartItems?.length === 0) {
    return (
      <div className="sticky top-20 lg:top-24 bg-card rounded-lg md:rounded-xl shadow-lg p-4 md:p-6 lg:p-8">
        <div className="text-center py-8 md:py-12">
          <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 mx-auto mb-4 md:mb-6 rounded-full bg-muted flex items-center justify-center">
            <Icon name="ShoppingCart" size={32} color="var(--color-muted-foreground)" />
          </div>
          <h3 className="text-lg md:text-xl lg:text-2xl font-heading font-semibold text-foreground mb-2">
            Your cart is empty
          </h3>
          <p className="text-sm md:text-base text-muted-foreground">
            Add items from the menu to get started
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="sticky top-20 lg:top-24 bg-card rounded-lg md:rounded-xl shadow-lg overflow-hidden">
      <div className="p-4 md:p-5 lg:p-6 bg-primary/5 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg md:text-xl lg:text-2xl font-heading font-semibold text-foreground">
            Your Cart
          </h3>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="text-sm md:text-base font-bold text-primary-foreground whitespace-nowrap">
              {cartItems?.reduce((sum, item) => sum + item?.quantity, 0)}
            </span>
          </div>
        </div>
      </div>
      <div className="max-h-[400px] md:max-h-[500px] overflow-y-auto p-4 md:p-5 lg:p-6">
        {cartItems?.map((item) => (
          <div key={item?.id} className="mb-4 pb-4 border-b border-border last:border-0">
            <div className="flex items-start gap-3 mb-3">
              <div className="flex-1 min-w-0">
                <h4 className="text-sm md:text-base font-semibold text-foreground mb-1 line-clamp-1">
                  {item?.name}
                </h4>
                <p className="text-xs md:text-sm text-muted-foreground whitespace-nowrap">
                  {currencySymbol}{item?.price?.toLocaleString()} each
                </p>
              </div>
              <button
                onClick={() => onRemoveItem(item?.id)}
                className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-error/10 transition-base"
              >
                <Icon name="Trash2" size={16} color="var(--color-error)" />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                <button
                  onClick={() => onUpdateQuantity(item?.id, item?.quantity - 1)}
                  disabled={item?.quantity <= 1}
                  className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md bg-background hover:bg-primary/10 disabled:opacity-50 disabled:cursor-not-allowed transition-base"
                >
                  <Icon name="Minus" size={14} color="var(--color-foreground)" />
                </button>
                <span className="text-sm md:text-base font-semibold text-foreground min-w-[1.5rem] text-center whitespace-nowrap">
                  {item?.quantity}
                </span>
                <button
                  onClick={() => onUpdateQuantity(item?.id, item?.quantity + 1)}
                  className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md bg-background hover:bg-primary/10 transition-base"
                >
                  <Icon name="Plus" size={14} color="var(--color-foreground)" />
                </button>
              </div>
              <span className="text-base md:text-lg font-bold text-primary whitespace-nowrap">
                {currencySymbol}{(item?.price * item?.quantity)?.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 md:p-5 lg:p-6 bg-muted/50 border-t border-border">
        <div className="space-y-2 md:space-y-3 mb-4 md:mb-5">
          <div className="flex items-center justify-between text-sm md:text-base">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-semibold text-foreground whitespace-nowrap">
              {currencySymbol}{subtotal?.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm md:text-base">
            <span className="text-muted-foreground">Delivery Fee</span>
            <span className="font-semibold text-foreground whitespace-nowrap">
              {currencySymbol}{deliveryFee?.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm md:text-base">
            <span className="text-muted-foreground">Tax (5%)</span>
            <span className="font-semibold text-foreground whitespace-nowrap">
              {currencySymbol}{tax?.toFixed(2)}
            </span>
          </div>
          <div className="pt-3 border-t border-border flex items-center justify-between">
            <span className="text-base md:text-lg font-heading font-semibold text-foreground">
              Total
            </span>
            <span className="text-xl md:text-2xl lg:text-3xl font-heading font-bold text-primary whitespace-nowrap">
              {currencySymbol}{total?.toFixed(2)}
            </span>
          </div>
        </div>

        {canCheckout ? (
          <Button
            variant="default"
            size="lg"
            fullWidth
            iconName="ArrowRight"
            iconPosition="right"
            onClick={() => navigate('/shopping-cart')}
          >
            Proceed to Checkout
          </Button>
        ) : (
          <div className="p-3 md:p-4 bg-warning/10 rounded-lg border border-warning/20">
            <div className="flex items-start gap-2 md:gap-3">
              <Icon name="Info" size={20} color="var(--color-warning)" className="flex-shrink-0 mt-0.5" />
              <p className="text-xs md:text-sm text-warning">
                Team Members can add items to cart. Contact your Manager or Admin to complete checkout.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSummaryPanel;