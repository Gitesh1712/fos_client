import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedNavigation from '../../components/navigation/RoleBasedNavigation';
import NavigationBreadcrumb from '../../components/navigation/NavigationBreadcrumb';
import { useCountryContext } from '../../components/navigation/CountryContextProvider';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import OrderSummaryCard from './components/OrderSummaryCard';
import DeliveryAddressSection from './components/DeliveryAddressSection';
import PaymentMethodSection from './components/PaymentMethodSection';
import DeliveryScheduleSection from './components/DeliveryScheduleSection';
import SecurityBadges from './components/SecurityBadges';

const Checkout = () => {
  const navigate = useNavigate();
  const { country, currencySymbol } = useCountryContext();
  const [userRole, setUserRole] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [selectedSchedule, setSelectedSchedule] = useState('asap');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const cartItems = [
  {
    id: 1,
    name: 'Butter Chicken with Naan',
    image: "https://images.unsplash.com/photo-1671507136750-05ebd0f97843",
    imageAlt: 'Creamy orange butter chicken curry served in traditional copper bowl with fresh naan bread on wooden table',
    price: country === 'India' ? 450 : 12.99,
    quantity: 2,
    restaurant: 'Spice Garden'
  },
  {
    id: 2,
    name: 'Paneer Tikka Masala',
    image: "https://images.unsplash.com/photo-1630415392674-ddad60850589",
    imageAlt: 'Grilled paneer cubes in rich red tikka masala gravy garnished with cream and coriander leaves',
    price: country === 'India' ? 380 : 10.99,
    quantity: 1,
    restaurant: 'Spice Garden'
  },
  {
    id: 3,
    name: 'Vegetable Biryani',
    image: "https://images.unsplash.com/photo-1728745118630-fc6793f4afd8",
    imageAlt: 'Aromatic basmati rice biryani with colorful vegetables and fried onions in traditional serving dish',
    price: country === 'India' ? 320 : 9.99,
    quantity: 1,
    restaurant: 'Spice Garden'
  }];


  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    const storedCountry = localStorage.getItem('userCountry');

    if (!storedRole || !storedCountry) {
      navigate('/login');
      return;
    }

    if (storedRole === 'team_member') {
      navigate('/restaurant-list');
      return;
    }

    setUserRole(storedRole);
    setIsLoading(false);
  }, [navigate]);

  const handleAddressSelect = (address) => {
    setSelectedAddress(address);
  };

  const handleAddNewAddress = (newAddress) => {
    setSelectedAddress({ ...newAddress, id: Date.now() });
  };

  const handlePaymentSelect = (payment) => {
    setSelectedPayment(payment);
  };

  const handleAddNewPayment = (newPayment) => {
    setSelectedPayment({ ...newPayment, id: Date.now() });
  };

  const handleScheduleSelect = (scheduleId) => {
    setSelectedSchedule(scheduleId);
  };

  const handleInstructionsChange = (instructions) => {
    setSpecialInstructions(instructions);
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      alert('Please select a delivery address');
      return;
    }

    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccessModal(true);

      setTimeout(() => {
        setShowSuccessModal(false);
        navigate('/order-history');
      }, 3000);
    }, 2000);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading checkout...</p>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedNavigation />
      
      <div className="pt-20 pb-24 md:pb-8">
        <NavigationBreadcrumb />
        
        <div className="container-safe">
          <div className="mb-6 md:mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
              Checkout
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Complete your order and enjoy delicious food delivered to your doorstep
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <DeliveryAddressSection
                country={country}
                selectedAddress={selectedAddress}
                onAddressSelect={handleAddressSelect}
                onAddNewAddress={handleAddNewAddress} />


              <PaymentMethodSection
                country={country}
                userRole={userRole}
                selectedPayment={selectedPayment}
                onPaymentSelect={handlePaymentSelect}
                onAddNewPayment={handleAddNewPayment} />


              <DeliveryScheduleSection
                selectedSchedule={selectedSchedule}
                onScheduleSelect={handleScheduleSelect}
                specialInstructions={specialInstructions}
                onInstructionsChange={handleInstructionsChange} />


              <SecurityBadges />
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <OrderSummaryCard
                  items={cartItems}
                  currencySymbol={currencySymbol} />


                <div className="space-y-3">
                  <Button
                    variant="default"
                    size="lg"
                    fullWidth
                    iconName="ShoppingBag"
                    iconPosition="left"
                    onClick={handlePlaceOrder}
                    loading={isProcessing}
                    disabled={!selectedAddress || !selectedPayment}>

                    {isProcessing ? 'Processing...' : 'Place Order'}
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    fullWidth
                    iconName="ArrowLeft"
                    iconPosition="left"
                    onClick={() => navigate('/shopping-cart')}>

                    Back to Cart
                  </Button>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex items-start gap-3">
                    <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-foreground font-medium mb-1">
                        Order Protection
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Your order is protected by our secure payment system and delivery guarantee
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showSuccessModal &&
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[200] p-4">
          <div className="bg-card rounded-xl shadow-2xl p-6 md:p-8 max-w-md w-full animate-in fade-in zoom-in duration-300">
            <div className="text-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="CheckCircle" size={40} className="text-success" />
              </div>
              <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-2">
                Order Placed Successfully!
              </h2>
              <p className="text-sm md:text-base text-muted-foreground mb-4">
                Your order has been confirmed and will be delivered soon
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Icon name="Clock" size={16} />
                <span>Redirecting to order history...</span>
              </div>
            </div>
          </div>
        </div>
      }
    </div>);

};

export default Checkout;