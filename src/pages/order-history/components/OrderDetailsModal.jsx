import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import OrderStatusBadge from './OrderStatusBadge';
import OrderItemCard from './OrderItemCard';

const OrderDetailsModal = ({ order, isOpen, onClose, currencySymbol, onCancelOrder, onReorder, userRole }) => {
  if (!isOpen || !order) return null;

  const canCancel = (userRole === 'admin' || userRole === 'manager') && 
                    (order?.status === 'pending' || order?.status === 'confirmed');

  const canReorder = order?.status === 'delivered' || order?.status === 'cancelled';

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-card rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-4 md:p-6 bg-card border-b border-border">
          <div>
            <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
              Order Details
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Order #{order?.orderId}
            </p>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
            className="flex-shrink-0"
          />
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-180px)] p-4 md:p-6">
          {/* Status and Date */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 md:gap-4 mb-6 md:mb-8 p-4 md:p-5 bg-muted/30 rounded-lg">
            <div>
              <OrderStatusBadge status={order?.status} />
              {order?.estimatedDelivery && order?.status !== 'delivered' && order?.status !== 'cancelled' && (
                <p className="text-xs md:text-sm text-muted-foreground mt-2 flex items-center gap-1.5">
                  <Icon name="Clock" size={14} />
                  <span>Est. delivery: {order?.estimatedDelivery}</span>
                </p>
              )}
            </div>
            
            <div className="text-left sm:text-right">
              <p className="text-xs md:text-sm text-muted-foreground">Order Date</p>
              <p className="text-sm md:text-base font-medium text-foreground mt-0.5">
                {new Date(order.date)?.toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>

          {/* Restaurant Info */}
          <div className="mb-6 md:mb-8">
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-3 md:mb-4 flex items-center gap-2">
              <Icon name="Store" size={20} />
              Restaurant Details
            </h3>
            <div className="p-4 md:p-5 bg-muted/30 rounded-lg">
              <p className="font-medium text-foreground text-sm md:text-base mb-2">
                {order?.restaurantName}
              </p>
              <p className="text-xs md:text-sm text-muted-foreground">
                {order?.restaurantAddress}
              </p>
            </div>
          </div>

          {/* Order Items */}
          <div className="mb-6 md:mb-8">
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-3 md:mb-4 flex items-center gap-2">
              <Icon name="ShoppingBag" size={20} />
              Order Items ({order?.items?.length})
            </h3>
            <div className="space-y-3">
              {order?.items?.map((item) => (
                <OrderItemCard
                  key={item?.id}
                  item={item}
                  currencySymbol={currencySymbol}
                />
              ))}
            </div>
          </div>

          {/* Delivery Address */}
          <div className="mb-6 md:mb-8">
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-3 md:mb-4 flex items-center gap-2">
              <Icon name="MapPin" size={20} />
              Delivery Address
            </h3>
            <div className="p-4 md:p-5 bg-muted/30 rounded-lg">
              <p className="text-sm md:text-base text-foreground whitespace-pre-line">
                {order?.deliveryAddress}
              </p>
            </div>
          </div>

          {/* Payment Details */}
          <div className="mb-6 md:mb-8">
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-3 md:mb-4 flex items-center gap-2">
              <Icon name="CreditCard" size={20} />
              Payment Details
            </h3>
            <div className="p-4 md:p-5 bg-muted/30 rounded-lg space-y-3">
              <div className="flex items-center justify-between text-sm md:text-base">
                <span className="text-muted-foreground">Payment Method</span>
                <span className="font-medium text-foreground">{order?.paymentMethod}</span>
              </div>
              
              <div className="pt-3 border-t border-border space-y-2">
                <div className="flex items-center justify-between text-sm md:text-base">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">{currencySymbol}{order?.subtotal?.toLocaleString()}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm md:text-base">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span className="text-foreground">{currencySymbol}{order?.deliveryFee?.toLocaleString()}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm md:text-base">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="text-foreground">{currencySymbol}{order?.tax?.toLocaleString()}</span>
                </div>
                
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <span className="font-semibold text-foreground text-base md:text-lg">Total Amount</span>
                  <span className="font-bold text-primary text-lg md:text-xl">
                    {currencySymbol}{order?.totalAmount?.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Notes */}
          {order?.notes && (
            <div>
              <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-3 md:mb-4 flex items-center gap-2">
                <Icon name="FileText" size={20} />
                Order Notes
              </h3>
              <div className="p-4 md:p-5 bg-muted/30 rounded-lg">
                <p className="text-sm md:text-base text-foreground">
                  {order?.notes}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-4 md:p-6 bg-card border-t border-border">
          {canCancel && (
            <Button
              variant="destructive"
              onClick={() => onCancelOrder(order?.orderId)}
              iconName="XCircle"
              iconPosition="left"
              className="flex-1 sm:flex-initial"
            >
              Cancel Order
            </Button>
          )}
          
          {canReorder && (
            <Button
              variant="secondary"
              onClick={() => onReorder(order)}
              iconName="RotateCcw"
              iconPosition="left"
              className="flex-1 sm:flex-initial"
            >
              Reorder
            </Button>
          )}
          
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 sm:flex-initial sm:ml-auto"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;