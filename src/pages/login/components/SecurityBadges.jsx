import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const badges = [
    {
      icon: 'Shield',
      label: 'SSL Secured',
      color: 'var(--color-success)'
    },
    {
      icon: 'Lock',
      label: 'Encrypted',
      color: 'var(--color-primary)'
    },
    {
      icon: 'CheckCircle2',
      label: 'Verified',
      color: 'var(--color-accent)'
    }
  ];

  return (
    <div className="mt-6 pt-6 border-t border-border">
      <div className="flex items-center justify-center gap-4 md:gap-6 flex-wrap">
        {badges?.map((badge, index) => (
          <div key={index} className="flex items-center gap-2">
            <Icon name={badge?.icon} size={16} color={badge?.color} className="md:w-5 md:h-5" />
            <span className="text-xs md:text-sm font-caption text-muted-foreground">
              {badge?.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityBadges;