import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const badges = [
    {
      icon: 'Shield',
      text: 'SSL Secured',
      color: 'text-success'
    },
    {
      icon: 'Lock',
      text: 'PCI Compliant',
      color: 'text-primary'
    },
    {
      icon: 'CheckCircle',
      text: 'Verified Payment',
      color: 'text-secondary'
    }
  ];

  return (
    <div className="bg-muted rounded-lg p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
        {badges?.map((badge, index) => (
          <div key={index} className="flex items-center gap-2">
            <Icon name={badge?.icon} size={20} className={badge?.color} />
            <span className="text-xs md:text-sm font-medium text-foreground">
              {badge?.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityBadges;