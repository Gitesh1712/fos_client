import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import RoleBasedNavigation from '../../components/navigation/RoleBasedNavigation';
import NavigationBreadcrumb from '../../components/navigation/NavigationBreadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CartItemCard from './components/CartItemCard';
import OrderSummary from './components/OrderSummary';
import DeliveryAddress from './components/DeliveryAddress';
import PromoCodeSection from './components/PromoCodeSection';
import EmptyCart from './components/EmptyCart';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState('team_member');
  const [userCountry, setUserCountry] = useState('India');
  const [currencySymbol, setCurrencySymbol] = useState('₹');
  const [cartItems, setCartItems] = useState([]);
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [deliveryAddress, setDeliveryAddress] = useState({
    street: '123 Main Street, Apartment 4B',
    city: 'Mumbai',
    postalCode: '400001',
    instructions: 'Ring the doorbell twice'
  });

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole') || 'team_member';
    const storedCountry = localStorage.getItem('userCountry') || 'India';
    setUserRole(storedRole);
    setUserCountry(storedCountry);
    setCurrencySymbol(storedCountry === 'America' ? '$' : '₹');

    const mockCartItems = [
    {
      id: 1,
      name: 'Butter Chicken with Naan',
      restaurantName: 'Spice Paradise',
      price: storedCountry === 'America' ? 15.99 : 450,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1613385109438-668d376fa611",
      imageAlt: 'Creamy orange butter chicken curry in white bowl with fresh naan bread on wooden table',
      customization: 'Extra spicy, no onions'
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      restaurantName: 'Italian Corner',
      price: storedCountry === 'America' ? 12.99 : 380,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1679877854226-dffafe5a3499",
      imageAlt: 'Fresh margherita pizza with melted mozzarella cheese, basil leaves and tomato sauce on wooden board',
      customization: null
    },
    {
      id: 3,
      name: 'Chicken Biryani',
      restaurantName: 'Royal Biryani House',
      price: storedCountry === 'America' ? 13.99 : 420,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1680928592636-24ac85972137",
      imageAlt: 'Aromatic chicken biryani with golden rice, tender chicken pieces, fried onions and boiled egg in traditional pot',
      customization: 'Medium spice level'
    }];


    setCartItems(mockCartItems);

    if (storedCountry === 'America') {
      setDeliveryAddress({
        street: '456 Oak Avenue, Suite 12',
        city: 'New York',
        postalCode: '10001',
        instructions: 'Leave at the front desk'
      });
    }
  }, []);

  const handleUpdateQuantity = (itemId, newQuantity) => {
    setCartItems((prevItems) =>
    prevItems?.map((item) =>
    item?.id === itemId ? { ...item, quantity: newQuantity } : item
    )
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems((prevItems) => prevItems?.filter((item) => item?.id !== itemId));
  };

  const handleApplyPromo = (promo) => {
    setAppliedPromo(promo);
  };

  const handleAddressChange = (newAddress) => {
    setDeliveryAddress(newAddress);
  };

  const calculateSubtotal = () => {
    return cartItems?.reduce((sum, item) => sum + item?.price * item?.quantity, 0);
  };

  const calculateDeliveryCharges = () => {
    const subtotal = calculateSubtotal();
    if (userCountry === 'America') {
      return subtotal > 30 ? 0 : 5.99;
    }
    return subtotal > 500 ? 0 : 40;
  };

  const calculateTaxes = () => {
    const subtotal = calculateSubtotal();
    return subtotal * 0.05;
  };

  const calculateDiscount = () => {
    if (!appliedPromo) return 0;

    const subtotal = calculateSubtotal();
    if (appliedPromo?.type === 'percentage') {
      return subtotal * appliedPromo?.discount / 100;
    }
    return appliedPromo?.discount;
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const delivery = calculateDeliveryCharges();
    const taxes = calculateTaxes();
    const discount = calculateDiscount();
    return subtotal + delivery + taxes - discount;
  };

  const handleProceedToCheckout = () => {
    if (cartItems?.length === 0) return;

    const minOrder = userCountry === 'America' ? 10 : 200;
    const subtotal = calculateSubtotal();

    if (subtotal < minOrder) {
      alert(`Minimum order amount is ${currencySymbol}${minOrder}`);
      return;
    }

    navigate('/checkout');
  };

  const handleSaveForLater = () => {
    alert('Cart saved successfully! You can continue shopping and come back later.');
  };

  const canCheckout = userRole === 'admin' || userRole === 'manager';
  const isReadOnly = userRole === 'team_member';

  if (cartItems?.length === 0) {
    return (
      <>
        <Helmet>
          <title>Shopping Cart - FoodHub RBAC</title>
          <meta name="description" content="Review your selected food items and proceed to checkout" />
        </Helmet>
        <RoleBasedNavigation />
        <NavigationBreadcrumb />
        <div className="min-h-screen bg-background pt-16 pb-20 md:pb-8">
          <EmptyCart />
        </div>
      </>);

  }

  return (
    <>
      <Helmet>
        <title>Shopping Cart ({cartItems?.length} items) - FoodHub RBAC</title>
        <meta name="description" content="Review your selected food items and proceed to checkout" />
      </Helmet>
      <RoleBasedNavigation />
      <NavigationBreadcrumb />
      <div className="min-h-screen bg-background pt-16 pb-20 md:pb-8">
        <div className="container-safe py-6 md:py-8">
          {/* Header */}
          <div className="mb-6 md:mb-8">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
              Shopping Cart
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              {cartItems?.length} {cartItems?.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>

          {/* Role-based Access Notice */}
          {isReadOnly &&
          <div className="mb-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
              <div className="flex items-start gap-3">
                <Icon name="Info" size={20} className="text-warning flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground mb-1">
                    Limited Access
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    As a Team Member, you can view and modify cart items but cannot proceed to checkout. Please contact your Manager or Admin to complete the order.
                  </p>
                </div>
              </div>
            </div>
          }

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Left Column - Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Cart Items List */}
              <div className="space-y-4">
                {cartItems?.map((item) =>
                <CartItemCard
                  key={item?.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemoveItem}
                  currencySymbol={currencySymbol}
                  isReadOnly={isReadOnly} />

                )}
              </div>

              {/* Promo Code Section */}
              {canCheckout &&
              <PromoCodeSection
                onApplyPromo={handleApplyPromo}
                appliedPromo={appliedPromo}
                isReadOnly={isReadOnly} />

              }

              {/* Continue Shopping Button - Mobile */}
              <div className="lg:hidden">
                <Button
                  variant="outline"
                  size="lg"
                  iconName="ArrowLeft"
                  iconPosition="left"
                  onClick={() => navigate('/restaurant-list')}
                  fullWidth>

                  Continue Shopping
                </Button>
              </div>
            </div>

            {/* Right Column - Summary & Actions */}
            <div className="space-y-6">
              {/* Delivery Address */}
              <DeliveryAddress
                address={deliveryAddress}
                onAddressChange={handleAddressChange}
                isReadOnly={isReadOnly} />


              {/* Order Summary */}
              <OrderSummary
                subtotal={calculateSubtotal()}
                deliveryCharges={calculateDeliveryCharges()}
                taxes={calculateTaxes()}
                discount={calculateDiscount()}
                total={calculateTotal()}
                currencySymbol={currencySymbol} />


              {/* Action Buttons */}
              <div className="space-y-3">
                {canCheckout ?
                <>
                    <Button
                    variant="default"
                    size="lg"
                    iconName="CreditCard"
                    iconPosition="right"
                    onClick={handleProceedToCheckout}
                    fullWidth>

                      Proceed to Checkout
                    </Button>
                    <Button
                    variant="outline"
                    size="lg"
                    iconName="ArrowLeft"
                    iconPosition="left"
                    onClick={() => navigate('/restaurant-list')}
                    fullWidth
                    className="hidden lg:flex">

                      Continue Shopping
                    </Button>
                  </> :

                <>
                    <Button
                    variant="default"
                    size="lg"
                    iconName="Save"
                    iconPosition="left"
                    onClick={handleSaveForLater}
                    fullWidth>

                      Save for Later
                    </Button>
                    <Button
                    variant="outline"
                    size="lg"
                    iconName="ArrowLeft"
                    iconPosition="left"
                    onClick={() => navigate('/restaurant-list')}
                    fullWidth
                    className="hidden lg:flex">

                      Continue Shopping
                    </Button>
                  </>
                }
              </div>

              {/* Minimum Order Notice */}
              {calculateSubtotal() < (userCountry === 'America' ? 10 : 200) &&
              <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                  <p className="text-xs text-muted-foreground text-center">
                    <Icon name="AlertCircle" size={14} className="inline mr-1" />
                    Minimum order: {currencySymbol}{userCountry === 'America' ? '10.00' : '200.00'}
                  </p>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </>);

};

export default ShoppingCart;