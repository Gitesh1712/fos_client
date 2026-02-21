import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <header className="bg-card shadow-sm border-b border-border">
      <div className="container-safe py-4 md:py-6">
        <div className="flex items-center justify-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' }}>
            <Icon name="UtensilsCrossed" size={24} color="#FFFFFF" className="md:w-7 md:h-7" />
          </div>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-heading font-bold text-foreground">
            FoodHub RBAC
          </h1>
        </div>
      </div>
    </header>
  );
};

export default LoginHeader;