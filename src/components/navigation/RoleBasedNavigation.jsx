import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from '../ui/Button';

const RoleBasedNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const [userRole, setUserRole] = useState('team_member');
  const [userCountry, setUserCountry] = useState('India');

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole') || 'team_member';
    const storedCountry = localStorage.getItem('userCountry') || 'India';
    setUserRole(storedRole);
    setUserCountry(storedCountry);
  }, []);

  const navigationItems = [
    {
      label: 'Restaurants',
      path: '/restaurant-list',
      icon: 'Store',
      roles: ['admin', 'manager', 'team_member'],
      countries: ['India', 'America']
    },
    {
      label: 'Cart',
      path: '/shopping-cart',
      icon: 'ShoppingCart',
      roles: ['admin', 'manager', 'team_member'],
      countries: ['India', 'America']
    },
    {
      label: 'Orders',
      path: '/order-history',
      icon: 'Package',
      roles: ['admin', 'manager'],
      countries: ['India', 'America']
    }
  ];

  const filteredNavItems = navigationItems?.filter(
    item => item?.roles?.includes(userRole) && item?.countries?.includes(userCountry)
  );

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userCountry');
    navigate('/login');
  };

  const isActive = (path) => {
    if (path === '/restaurant-list') {
      return location?.pathname === path || location?.pathname === '/restaurant-menu';
    }
    return location?.pathname === path;
  };

  if (isMobile) {
    return (
      <nav className="mobile-nav">
        {filteredNavItems?.map((item) => (
          <Link
            key={item?.path}
            to={item?.path}
            className={`mobile-nav-item ${isActive(item?.path) ? 'active' : ''}`}
          >
            <Icon name={item?.icon} size={24} />
            <span>{item?.label}</span>
          </Link>
        ))}
        <button
          onClick={handleLogout}
          className="mobile-nav-item"
        >
          <Icon name="LogOut" size={24} />
          <span>Logout</span>
        </button>
      </nav>
    );
  }

  return (
    <header className="nav-header">
      <div className="nav-header-logo">
        <div className="nav-header-brand">
          <Icon name="UtensilsCrossed" size={24} color="#FFFFFF" />
        </div>
        <h1 className="nav-header-title">FoodHub RBAC</h1>
      </div>
      <nav className="nav-items flex-1">
        {filteredNavItems?.map((item) => (
          <Link
            key={item?.path}
            to={item?.path}
            className={`nav-item ${isActive(item?.path) ? 'active' : ''}`}
          >
            {item?.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <div className="country-indicator">
          <Icon name="MapPin" size={16} />
          <span>{userCountry}</span>
        </div>
        <div className="role-badge">
          {userRole === 'admin' ? 'Admin' : userRole === 'manager' ? 'Manager' : 'Team Member'}
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="LogOut"
          iconPosition="left"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>
    </header>
  );
};

export default RoleBasedNavigation;