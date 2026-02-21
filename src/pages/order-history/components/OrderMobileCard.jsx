import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import OrderStatusBadge from './OrderStatusBadge';

const OrderMobileCard = ({ order, currencySymbol, onViewDetails, onCancelOrder, onReorder, userRole }) => {
  const canCancel = (userRole === 'admin' || userRole === 'manager') && 
                    (order?.status === 'pending' || order?.status === 'confirmed');

  const canReorder = order?.status === 'delivered' || order?.status === 'cancelled';

  return (
    <div className="bg-card rounded-xl shadow-md p-4 transition-base hover:shadow-lg">
      {/* Header */}
      <div className="flex items-start justify-between mb-4 pb-4 border-b border-border">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground text-base mb-1">
            Order #{order?.orderId}
          </p>
          <p className="text-sm text-muted-foreground">
            {new Date(order.date)?.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
        <OrderStatusBadge status={order?.status} />
      </div>
      {/* Restaurant Info */}
      <div className="flex items-start gap-3 mb-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
          <Icon name="Store" size={20} className="text-muted-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground text-sm mb-1 line-clamp-1">
            {order?.restaurantName}
          </p>
          <p className="text-xs text-muted-foreground">
            {order?.items?.length} item{order?.items?.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
      {/* Amount */}
      <div className="flex items-center justify-between mb-4 p-3 bg-muted/30 rounded-lg">
        <span className="text-sm text-muted-foreground">Total Amount</span>
        <span className="font-bold text-primary text-lg">
          {currencySymbol}{order?.totalAmount?.toLocaleString()}
        </span>
      </div>
      {/* Actions */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewDetails(order)}
          iconName="Eye"
          iconPosition="left"
          fullWidth
        >
          View Details
        </Button>

        {canCancel && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onCancelOrder(order?.orderId)}
            iconName="XCircle"
            className="text-error hover:text-error hover:bg-error/10"
          />
        )}

        {canReorder && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onReorder(order)}
            iconName="RotateCcw"
            className="text-primary hover:text-primary hover:bg-primary/10"
          />
        )}
      </div>
    </div>
  );
};

export default OrderMobileCard;