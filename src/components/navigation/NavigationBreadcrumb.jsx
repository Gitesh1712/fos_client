import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const NavigationBreadcrumb = () => {
  const location = useLocation();

  const breadcrumbMap = {
    '/restaurant-list': [
      { label: 'Home', path: '/restaurant-list' }
    ],
    '/restaurant-menu': [
      { label: 'Restaurants', path: '/restaurant-list' },
      { label: 'Menu', path: '/restaurant-menu' }
    ],
    '/shopping-cart': [
      { label: 'Restaurants', path: '/restaurant-list' },
      { label: 'Cart', path: '/shopping-cart' }
    ],
    '/checkout': [
      { label: 'Restaurants', path: '/restaurant-list' },
      { label: 'Cart', path: '/shopping-cart' },
      { label: 'Checkout', path: '/checkout' }
    ],
    '/order-history': [
      { label: 'Orders', path: '/order-history' }
    ]
  };

  const breadcrumbs = breadcrumbMap?.[location?.pathname] || [];

  if (breadcrumbs?.length === 0 || location?.pathname === '/login') {
    return null;
  }

  return (
    <nav className="breadcrumb container-safe">
      {breadcrumbs?.map((crumb, index) => (
        <div key={crumb?.path} className="breadcrumb-item">
          {index > 0 && (
            <Icon name="ChevronRight" size={16} className="breadcrumb-separator" />
          )}
          {index === breadcrumbs?.length - 1 ? (
            <span className="breadcrumb-current">{crumb?.label}</span>
          ) : (
            <Link to={crumb?.path} className="breadcrumb-link">
              {crumb?.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
};

export default NavigationBreadcrumb;