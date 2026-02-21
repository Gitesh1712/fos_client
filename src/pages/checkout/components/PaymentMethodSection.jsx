import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PaymentMethodSection = ({ country, userRole, selectedPayment, onPaymentSelect, onAddNewPayment }) => {
  const [showNewPaymentForm, setShowNewPaymentForm] = useState(false);
  const [newPayment, setNewPayment] = useState({
    type: '',
    cardNumber: '',
    cardHolder: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    upiId: ''
  });

  const canManagePayments = userRole === 'admin';

  const savedPayments = country === 'India' ? [
    {
      id: 1,
      type: 'upi',
      upiId: 'thanos@paytm',
      isDefault: true
    },
    {
      id: 2,
      type: 'card',
      cardNumber: '**** **** **** 4532',
      cardHolder: 'Thanos',
      expiryMonth: '12',
      expiryYear: '2026',
      isDefault: false
    }
  ] : [
    {
      id: 1,
      type: 'card',
      cardNumber: '**** **** **** 8765',
      cardHolder: 'Travis Scott',
      expiryMonth: '09',
      expiryYear: '2027',
      isDefault: true
    }
  ];

  const paymentTypeOptions = country === 'India' ? [
    { value: 'upi', label: 'UPI' },
    { value: 'card', label: 'Credit/Debit Card' }
  ] : [
    { value: 'card', label: 'Credit/Debit Card' }
  ];

  const monthOptions = Array.from({ length: 12 }, (_, i) => ({
    value: String(i + 1)?.padStart(2, '0'),
    label: String(i + 1)?.padStart(2, '0')
  }));

  const yearOptions = Array.from({ length: 10 }, (_, i) => {
    const year = new Date()?.getFullYear() + i;
    return { value: String(year), label: String(year) };
  });

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setNewPayment(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setNewPayment(prev => ({ ...prev, [name]: value }));
  };

  const handleSavePayment = () => {
    onAddNewPayment(newPayment);
    setShowNewPaymentForm(false);
    setNewPayment({
      type: '',
      cardNumber: '',
      cardHolder: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      upiId: ''
    });
  };

  const getPaymentIcon = (type) => {
    switch (type) {
      case 'upi':
        return 'Smartphone';
      case 'card':
        return 'CreditCard';
      default:
        return 'Wallet';
    }
  };

  return (
    <div className="bg-card rounded-xl shadow-md p-4 md:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground">
          Payment Method
        </h2>
        {canManagePayments && !showNewPaymentForm && (
          <Button
            variant="outline"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            onClick={() => setShowNewPaymentForm(true)}
          >
            Add New
          </Button>
        )}
      </div>
      {!canManagePayments && (
        <div className="mb-4 p-3 md:p-4 bg-warning/10 border border-warning/20 rounded-lg flex items-start gap-3">
          <Icon name="AlertCircle" size={20} className="text-warning flex-shrink-0 mt-0.5" />
          <p className="text-sm md:text-base text-warning">
            You don't have permission to add or modify payment methods. Please contact an administrator.
          </p>
        </div>
      )}
      {!showNewPaymentForm ? (
        <div className="space-y-3 md:space-y-4">
          {savedPayments?.map((payment) => (
            <div
              key={payment?.id}
              onClick={() => onPaymentSelect(payment)}
              className={`p-4 md:p-5 rounded-lg border-2 cursor-pointer transition-base ${
                selectedPayment?.id === payment?.id
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-1 flex items-center justify-center ${
                  selectedPayment?.id === payment?.id
                    ? 'border-primary bg-primary' :'border-border'
                }`}>
                  {selectedPayment?.id === payment?.id && (
                    <Icon name="Check" size={12} color="#FFFFFF" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon name={getPaymentIcon(payment?.type)} size={20} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-base md:text-lg font-semibold text-foreground">
                          {payment?.type === 'upi' ? 'UPI' : 'Card'}
                        </h3>
                        {payment?.isDefault && (
                          <span className="px-2 py-0.5 bg-success/10 text-success text-xs rounded-full">
                            Default
                          </span>
                        )}
                      </div>
                      {payment?.type === 'upi' ? (
                        <p className="text-sm md:text-base text-muted-foreground">
                          {payment?.upiId}
                        </p>
                      ) : (
                        <>
                          <p className="text-sm md:text-base text-muted-foreground">
                            {payment?.cardNumber}
                          </p>
                          <p className="text-xs md:text-sm text-muted-foreground">
                            Expires: {payment?.expiryMonth}/{payment?.expiryYear}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <Select
            label="Payment Type"
            options={paymentTypeOptions}
            value={newPayment?.type}
            onChange={(value) => handleSelectChange('type', value)}
            placeholder="Select payment type"
            required
          />

          {newPayment?.type === 'upi' && (
            <Input
              label="UPI ID"
              type="text"
              name="upiId"
              placeholder="yourname@paytm"
              value={newPayment?.upiId}
              onChange={handleInputChange}
              required
            />
          )}

          {newPayment?.type === 'card' && (
            <>
              <Input
                label="Card Number"
                type="text"
                name="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={newPayment?.cardNumber}
                onChange={handleInputChange}
                maxLength={19}
                required
              />
              <Input
                label="Cardholder Name"
                type="text"
                name="cardHolder"
                placeholder="Name on card"
                value={newPayment?.cardHolder}
                onChange={handleInputChange}
                required
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Select
                  label="Expiry Month"
                  options={monthOptions}
                  value={newPayment?.expiryMonth}
                  onChange={(value) => handleSelectChange('expiryMonth', value)}
                  placeholder="MM"
                  required
                />
                <Select
                  label="Expiry Year"
                  options={yearOptions}
                  value={newPayment?.expiryYear}
                  onChange={(value) => handleSelectChange('expiryYear', value)}
                  placeholder="YYYY"
                  required
                />
                <Input
                  label="CVV"
                  type="text"
                  name="cvv"
                  placeholder="123"
                  value={newPayment?.cvv}
                  onChange={handleInputChange}
                  maxLength={3}
                  required
                />
              </div>
            </>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              variant="default"
              onClick={handleSavePayment}
              iconName="Save"
              iconPosition="left"
              disabled={!newPayment?.type}
            >
              Save Payment
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowNewPaymentForm(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentMethodSection;