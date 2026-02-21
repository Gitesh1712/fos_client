import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import OrderStatusBadge from './OrderStatusBadge';

const OrderTableRow = ({ order, currencySymbol, onViewDetails, onCancelOrder, onReorder, userRole }) => {
  const canCancel = (userRole === 'admin' || userRole === 'manager') && 
                    (order?.status === 'pending' || order?.status === 'confirmed');

  const canReorder = order?.status === 'delivered' || order?.status === 'cancelled';

  return (
    <tr className="border-b border-border hover:bg-muted/30 transition-base">
      <td className="px-4 md:px-6 py-4 md:py-5">
        <div className="flex flex-col gap-1">
          <p className="font-medium text-foreground text-sm md:text-base">
            #{order?.orderId}
          </p>
          <p className="text-xs md:text-sm text-muted-foreground">
            {new Date(order.date)?.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </p>
        </div>
      </td>
      <td className="px-4 md:px-6 py-4 md:py-5">
        <div className="flex items-start gap-2 md:gap-3">
          <Icon name="Store" size={18} className="text-muted-foreground flex-shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="font-medium text-foreground text-sm md:text-base line-clamp-1">
              {order?.restaurantName}
            </p>
            <p className="text-xs md:text-sm text-muted-foreground line-clamp-1">
              {order?.items?.length} item{order?.items?.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </td>
      <td className="px-4 md:px-6 py-4 md:py-5">
        <p className="font-semibold text-foreground text-sm md:text-base whitespace-nowrap">
          {currencySymbol}{order?.totalAmount?.toLocaleString()}
        </p>
      </td>
      <td className="px-4 md:px-6 py-4 md:py-5">
        <OrderStatusBadge status={order?.status} />
      </td>
      <td className="px-4 md:px-6 py-4 md:py-5">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(order)}
            iconName="Eye"
            iconPosition="left"
          >
            View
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
      </td>
    </tr>
  );
};

export default OrderTableRow;