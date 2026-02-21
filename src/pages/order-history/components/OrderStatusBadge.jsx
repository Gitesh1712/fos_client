import React from 'react';

const OrderStatusBadge = ({ status }) => {
  const statusConfig = {
    pending: {
      label: 'Pending',
      bgColor: 'bg-warning/10',
      textColor: 'text-warning',
      borderColor: 'border-warning/20'
    },
    confirmed: {
      label: 'Confirmed',
      bgColor: 'bg-secondary/10',
      textColor: 'text-secondary',
      borderColor: 'border-secondary/20'
    },
    preparing: {
      label: 'Preparing',
      bgColor: 'bg-accent/10',
      textColor: 'text-accent',
      borderColor: 'border-accent/20'
    },
    out_for_delivery: {
      label: 'Out for Delivery',
      bgColor: 'bg-primary/10',
      textColor: 'text-primary',
      borderColor: 'border-primary/20'
    },
    delivered: {
      label: 'Delivered',
      bgColor: 'bg-success/10',
      textColor: 'text-success',
      borderColor: 'border-success/20'
    },
    cancelled: {
      label: 'Cancelled',
      bgColor: 'bg-error/10',
      textColor: 'text-error',
      borderColor: 'border-error/20'
    }
  };

  const config = statusConfig?.[status] || statusConfig?.pending;

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium border ${config?.bgColor} ${config?.textColor} ${config?.borderColor} transition-base`}>
      <span className={`w-2 h-2 rounded-full ${config?.textColor?.replace('text-', 'bg-')} animate-pulse`}></span>
      {config?.label}
    </span>
  );
};

export default OrderStatusBadge;