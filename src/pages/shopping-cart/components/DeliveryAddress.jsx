import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const DeliveryAddress = ({ address, onAddressChange, isReadOnly = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedAddress, setEditedAddress] = useState(address);

  const handleSave = () => {
    onAddressChange(editedAddress);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedAddress(address);
    setIsEditing(false);
  };

  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-md border border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
          Delivery Address
        </h2>
        {!isReadOnly && !isEditing && (
          <Button
            variant="ghost"
            size="sm"
            iconName="Edit2"
            iconPosition="left"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </Button>
        )}
      </div>
      {isEditing ? (
        <div className="space-y-4">
          <Input
            label="Street Address"
            type="text"
            value={editedAddress?.street}
            onChange={(e) => setEditedAddress({ ...editedAddress, street: e?.target?.value })}
            placeholder="Enter street address"
            required
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="City"
              type="text"
              value={editedAddress?.city}
              onChange={(e) => setEditedAddress({ ...editedAddress, city: e?.target?.value })}
              placeholder="Enter city"
              required
            />
            
            <Input
              label="Postal Code"
              type="text"
              value={editedAddress?.postalCode}
              onChange={(e) => setEditedAddress({ ...editedAddress, postalCode: e?.target?.value })}
              placeholder="Enter postal code"
              required
            />
          </div>

          <Input
            label="Delivery Instructions (Optional)"
            type="text"
            value={editedAddress?.instructions || ''}
            onChange={(e) => setEditedAddress({ ...editedAddress, instructions: e?.target?.value })}
            placeholder="E.g., Ring the doorbell twice"
          />

          <div className="flex gap-3">
            <Button
              variant="default"
              size="sm"
              iconName="Check"
              iconPosition="left"
              onClick={handleSave}
            >
              Save Address
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCancel}
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Icon name="MapPin" size={20} className="text-primary mt-1 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm md:text-base text-foreground font-medium mb-1">
                {address?.street}
              </p>
              <p className="text-sm text-muted-foreground">
                {address?.city}, {address?.postalCode}
              </p>
              {address?.instructions && (
                <p className="text-xs text-muted-foreground mt-2 italic">
                  Note: {address?.instructions}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeliveryAddress;