import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const DeliveryAddressSection = ({ country, selectedAddress, onAddressSelect, onAddNewAddress }) => {
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zipCode: '',
    isDefault: false
  });

  const savedAddresses = country === 'India' ? [
    {
      id: 1,
      fullName: 'Thanos',
      phone: '+91 98765 43210',
      addressLine1: 'Avengers Tower, Floor 42',
      addressLine2: 'Bandra Kurla Complex',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400051',
      isDefault: true
    },
    {
      id: 2,
      fullName: 'Thor Odinson',
      phone: '+91 87654 32109',
      addressLine1: 'Asgard Residency, Wing A',
      addressLine2: 'Whitefield',
      city: 'Bangalore',
      state: 'Karnataka',
      zipCode: '560066',
      isDefault: false
    }
  ] : [
    {
      id: 1,
      fullName: 'Travis Scott',
      phone: '+1 555-0123',
      addressLine1: '350 Fifth Avenue',
      addressLine2: 'Suite 4200',
      city: 'New York',
      state: 'NY',
      zipCode: '10118',
      isDefault: true
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setNewAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    setNewAddress(prev => ({ ...prev, isDefault: e?.target?.checked }));
  };

  const handleSaveAddress = () => {
    onAddNewAddress(newAddress);
    setShowNewAddressForm(false);
    setNewAddress({
      fullName: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      zipCode: '',
      isDefault: false
    });
  };

  return (
    <div className="bg-card rounded-xl shadow-md p-4 md:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground">
          Delivery Address
        </h2>
        {!showNewAddressForm && (
          <Button
            variant="outline"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            onClick={() => setShowNewAddressForm(true)}
          >
            Add New
          </Button>
        )}
      </div>
      {!showNewAddressForm ? (
        <div className="space-y-3 md:space-y-4">
          {savedAddresses?.map((address) => (
            <div
              key={address?.id}
              onClick={() => onAddressSelect(address)}
              className={`p-4 md:p-5 rounded-lg border-2 cursor-pointer transition-base ${
                selectedAddress?.id === address?.id
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-1 flex items-center justify-center ${
                  selectedAddress?.id === address?.id
                    ? 'border-primary bg-primary' :'border-border'
                }`}>
                  {selectedAddress?.id === address?.id && (
                    <Icon name="Check" size={12} color="#FFFFFF" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-base md:text-lg font-semibold text-foreground">
                      {address?.fullName}
                    </h3>
                    {address?.isDefault && (
                      <span className="px-2 py-0.5 bg-success/10 text-success text-xs rounded-full">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground mb-1">
                    {address?.phone}
                  </p>
                  <p className="text-sm md:text-base text-foreground">
                    {address?.addressLine1}
                    {address?.addressLine2 && `, ${address?.addressLine2}`}
                  </p>
                  <p className="text-sm md:text-base text-foreground">
                    {address?.city}, {address?.state} {address?.zipCode}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            name="fullName"
            placeholder="Enter full name"
            value={newAddress?.fullName}
            onChange={handleInputChange}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            name="phone"
            placeholder={country === 'India' ? '+91 XXXXX XXXXX' : '+1 XXX-XXXX'}
            value={newAddress?.phone}
            onChange={handleInputChange}
            required
          />
          <Input
            label="Address Line 1"
            type="text"
            name="addressLine1"
            placeholder="Street address, building name"
            value={newAddress?.addressLine1}
            onChange={handleInputChange}
            required
          />
          <Input
            label="Address Line 2"
            type="text"
            name="addressLine2"
            placeholder="Apartment, suite, floor (optional)"
            value={newAddress?.addressLine2}
            onChange={handleInputChange}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="City"
              type="text"
              name="city"
              placeholder="Enter city"
              value={newAddress?.city}
              onChange={handleInputChange}
              required
            />
            <Input
              label="State"
              type="text"
              name="state"
              placeholder={country === 'India' ? 'Enter state' : 'Enter state (e.g., NY)'}
              value={newAddress?.state}
              onChange={handleInputChange}
              required
            />
          </div>
          <Input
            label={country === 'India' ? 'PIN Code' : 'ZIP Code'}
            type="text"
            name="zipCode"
            placeholder={country === 'India' ? 'Enter 6-digit PIN' : 'Enter 5-digit ZIP'}
            value={newAddress?.zipCode}
            onChange={handleInputChange}
            required
          />
          <Checkbox
            label="Set as default address"
            checked={newAddress?.isDefault}
            onChange={handleCheckboxChange}
          />
          <div className="flex gap-3 pt-2">
            <Button
              variant="default"
              onClick={handleSaveAddress}
              iconName="Save"
              iconPosition="left"
            >
              Save Address
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowNewAddressForm(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeliveryAddressSection;