import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const PromoCodeSection = ({ onApplyPromo, appliedPromo, isReadOnly = false }) => {
  const [promoCode, setPromoCode] = useState('');
  const [error, setError] = useState('');
  const [isApplying, setIsApplying] = useState(false);

  const validPromoCodes = [
    { code: 'SAVE10', discount: 10, type: 'percentage' },
    { code: 'FLAT50', discount: 50, type: 'fixed' },
    { code: 'WELCOME20', discount: 20, type: 'percentage' }
  ];

  const handleApply = () => {
    if (!promoCode?.trim()) {
      setError('Please enter a promo code');
      return;
    }

    setIsApplying(true);
    setError('');

    setTimeout(() => {
      const validPromo = validPromoCodes?.find(
        p => p?.code?.toLowerCase() === promoCode?.trim()?.toLowerCase()
      );

      if (validPromo) {
        onApplyPromo(validPromo);
        setPromoCode('');
        setError('');
      } else {
        setError('Invalid promo code. Please try again.');
      }
      setIsApplying(false);
    }, 500);
  };

  const handleRemove = () => {
    onApplyPromo(null);
    setPromoCode('');
    setError('');
  };

  if (isReadOnly && !appliedPromo) {
    return null;
  }

  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-md border border-border">
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4">
        Promo Code
      </h3>
      {appliedPromo ? (
        <div className="flex items-center justify-between p-3 md:p-4 bg-success/10 rounded-lg border border-success/20">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-10 h-10 bg-success/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="Tag" size={20} className="text-success" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">
                {appliedPromo?.code}
              </p>
              <p className="text-xs text-muted-foreground">
                {appliedPromo?.type === 'percentage' 
                  ? `${appliedPromo?.discount}% discount applied`
                  : `Flat discount applied`
                }
              </p>
            </div>
          </div>
          {!isReadOnly && (
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              onClick={handleRemove}
              className="flex-shrink-0"
            />
          )}
        </div>
      ) : (
        !isReadOnly && (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => {
                    setPromoCode(e?.target?.value?.toUpperCase());
                    setError('');
                  }}
                  error={error}
                />
              </div>
              <Button
                variant="outline"
                size="default"
                iconName="Tag"
                iconPosition="left"
                onClick={handleApply}
                loading={isApplying}
                disabled={!promoCode?.trim()}
                className="sm:w-auto"
              >
                Apply
              </Button>
            </div>

            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground mb-2">
                <Icon name="Info" size={14} className="inline mr-1" />
                Available promo codes:
              </p>
              <div className="flex flex-wrap gap-2">
                {validPromoCodes?.map((promo) => (
                  <button
                    key={promo?.code}
                    onClick={() => setPromoCode(promo?.code)}
                    className="px-2 py-1 bg-background rounded text-xs font-mono text-primary hover:bg-primary/10 transition-base"
                  >
                    {promo?.code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default PromoCodeSection;