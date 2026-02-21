import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Button from '../../components/ui/Button';
import RoleBasedNavigation from '../../components/navigation/RoleBasedNavigation';
import NavigationBreadcrumb from '../../components/navigation/NavigationBreadcrumb';
import OrderFilters from './components/OrderFilters';
import OrderTableRow from './components/OrderTableRow';
import OrderMobileCard from './components/OrderMobileCard';
import OrderDetailsModal from './components/OrderDetailsModal';
import EmptyOrderState from './components/EmptyOrderState';

const OrderHistory = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const [userRole, setUserRole] = useState('team_member');
  const [userCountry, setUserCountry] = useState('India');
  const [currencySymbol, setCurrencySymbol] = useState('₹');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    status: 'all',
    restaurant: 'all'
  });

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
    setCurrencySymbol(storedCountry === 'America' ? '$' : '₹');
  }, []);

  const mockRestaurants = [
  { id: 'rest1', name: 'Spice Garden', country: 'India' },
  { id: 'rest2', name: 'Tandoor Palace', country: 'India' },
  { id: 'rest3', name: 'The American Diner', country: 'America' },
  { id: 'rest4', name: 'Burger Haven', country: 'America' }];


  const allOrders = [
  {
    orderId: 'ORD-2025-001',
    date: '2025-12-28T14:30:00',
    restaurantName: 'Spice Garden',
    restaurantAddress: '123 MG Road, Bangalore, Karnataka 560001',
    country: 'India',
    items: [
    {
      id: 1,
      name: 'Butter Chicken',
      image: "https://images.unsplash.com/photo-1717100468069-333fe350a81b",
      imageAlt: 'Creamy orange butter chicken curry with tender chicken pieces in rich tomato-based gravy served in white bowl',
      quantity: 2,
      price: 350,
      customizations: ['Extra Spicy', 'No Onions']
    },
    {
      id: 2,
      name: 'Garlic Naan',
      image: "https://images.unsplash.com/photo-1631091877727-4d290fc3e95d",
      imageAlt: 'Golden brown garlic naan bread with visible garlic pieces and butter glaze on wooden serving board',
      quantity: 4,
      price: 50,
      customizations: []
    }],

    subtotal: 900,
    deliveryFee: 40,
    tax: 90,
    totalAmount: 1030,
    status: 'delivered',
    paymentMethod: 'Credit Card (****4532)',
    deliveryAddress: 'Flat 402, Green Valley Apartments\nKoramangala 5th Block\nBangalore, Karnataka 560095',
    estimatedDelivery: null,
    notes: 'Please ring the doorbell twice',
    placedBy: 'Thanos'
  },
  {
    orderId: 'ORD-2025-002',
    date: '2025-12-29T11:15:00',
    restaurantName: 'Tandoor Palace',
    restaurantAddress: '456 Brigade Road, Bangalore, Karnataka 560025',
    country: 'India',
    items: [
    {
      id: 3,
      name: 'Paneer Tikka',
      image: "https://images.unsplash.com/photo-1547104550-386a4a8594bd",
      imageAlt: 'Grilled paneer tikka cubes with charred edges marinated in red spices served on skewers with mint chutney',
      quantity: 1,
      price: 280,
      customizations: ['Medium Spice']
    },
    {
      id: 4,
      name: 'Dal Makhani',
      image: "https://images.unsplash.com/photo-1680359869925-1efb91d82159",
      imageAlt: 'Creamy black lentil dal makhani with butter swirl in traditional copper serving bowl with garnish',
      quantity: 1,
      price: 220,
      customizations: []
    }],

    subtotal: 500,
    deliveryFee: 30,
    tax: 50,
    totalAmount: 580,
    status: 'out_for_delivery',
    paymentMethod: 'UPI',
    deliveryAddress: 'Office 12B, Tech Park\nWhitefield Main Road\nBangalore, Karnataka 560066',
    estimatedDelivery: '12:30 PM',
    notes: null,
    placedBy: 'Thor'
  },
  {
    orderId: 'ORD-2025-003',
    date: '2025-12-27T19:45:00',
    restaurantName: 'The American Diner',
    restaurantAddress: '789 Broadway Street, New York, NY 10012',
    country: 'America',
    items: [
    {
      id: 5,
      name: 'Classic Cheeseburger',
      image: "https://images.unsplash.com/photo-1692688649681-901967b9d50c",
      imageAlt: 'Juicy beef cheeseburger with melted cheddar cheese lettuce tomato and pickles in sesame seed bun',
      quantity: 2,
      price: 12,
      customizations: ['Extra Cheese', 'No Pickles']
    },
    {
      id: 6,
      name: 'French Fries',
      image: "https://images.unsplash.com/photo-1491449347753-6b0223fb6931",
      imageAlt: 'Golden crispy french fries served in red paper container with ketchup on the side',
      quantity: 2,
      price: 5,
      customizations: ['Large Size']
    }],

    subtotal: 34,
    deliveryFee: 5,
    tax: 3,
    totalAmount: 42,
    status: 'delivered',
    paymentMethod: 'Debit Card (****8765)',
    deliveryAddress: 'Apartment 5C\n234 Park Avenue\nNew York, NY 10016',
    estimatedDelivery: null,
    notes: 'Leave at door',
    placedBy: 'Travis'
  },
  {
    orderId: 'ORD-2025-004',
    date: '2025-12-29T10:00:00',
    restaurantName: 'Burger Haven',
    restaurantAddress: '321 Main Street, Los Angeles, CA 90012',
    country: 'America',
    items: [
    {
      id: 7,
      name: 'BBQ Bacon Burger',
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_119e5947e-1765745777517.png",
      imageAlt: 'Gourmet BBQ bacon burger with crispy bacon strips barbecue sauce and onion rings in brioche bun',
      quantity: 1,
      price: 15,
      customizations: ['Extra Bacon']
    }],

    subtotal: 15,
    deliveryFee: 4,
    tax: 2,
    totalAmount: 21,
    status: 'confirmed',
    paymentMethod: 'Credit Card (****2341)',
    deliveryAddress: '567 Sunset Boulevard\nLos Angeles, CA 90028',
    estimatedDelivery: '11:00 AM',
    notes: null,
    placedBy: 'Travis'
  },
  {
    orderId: 'ORD-2025-005',
    date: '2025-12-26T13:20:00',
    restaurantName: 'Spice Garden',
    restaurantAddress: '123 MG Road, Bangalore, Karnataka 560001',
    country: 'India',
    items: [
    {
      id: 8,
      name: 'Biryani',
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_1163bf79e-1766842422805.png",
      imageAlt: 'Aromatic chicken biryani rice with tender meat pieces saffron strands and fried onions in traditional handi',
      quantity: 1,
      price: 320,
      customizations: ['Chicken', 'Extra Raita']
    }],

    subtotal: 320,
    deliveryFee: 40,
    tax: 32,
    totalAmount: 392,
    status: 'cancelled',
    paymentMethod: 'Cash on Delivery',
    deliveryAddress: 'Flat 402, Green Valley Apartments\nKoramangala 5th Block\nBangalore, Karnataka 560095',
    estimatedDelivery: null,
    notes: 'Cancelled by customer',
    placedBy: 'Thanos'
  }];


  const getFilteredOrders = () => {
    let filtered = allOrders;

    if (userRole === 'team_member') {
      const userName = userCountry === 'India' ? 'Thanos' : 'Travis';
      filtered = filtered?.filter((order) => order?.placedBy === userName);
    }

    filtered = filtered?.filter((order) => order?.country === userCountry);

    if (filters?.startDate) {
      filtered = filtered?.filter((order) =>
      new Date(order.date) >= new Date(filters.startDate)
      );
    }

    if (filters?.endDate) {
      filtered = filtered?.filter((order) =>
      new Date(order.date) <= new Date(filters.endDate + 'T23:59:59')
      );
    }

    if (filters?.status !== 'all') {
      filtered = filtered?.filter((order) => order?.status === filters?.status);
    }

    if (filters?.restaurant !== 'all') {
      const selectedRestaurant = mockRestaurants?.find((r) => r?.id === filters?.restaurant);
      if (selectedRestaurant) {
        filtered = filtered?.filter((order) =>
        order?.restaurantName === selectedRestaurant?.name
        );
      }
    }

    return filtered?.sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const filteredOrders = getFilteredOrders();
  const availableRestaurants = mockRestaurants?.filter((r) => r?.country === userCountry);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      startDate: '',
      endDate: '',
      status: 'all',
      restaurant: 'all'
    });
  };

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleCancelOrder = (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      alert(`Order ${orderId} has been cancelled successfully.`);
      setIsModalOpen(false);
    }
  };

  const handleReorder = (order) => {
    alert(`Items from order ${order?.orderId} have been added to your cart.`);
    navigate('/shopping-cart');
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      alert('Order history exported successfully!');
      setIsExporting(false);
    }, 1500);
  };

  const hasActiveFilters = filters?.startDate || filters?.endDate ||
  filters?.status !== 'all' || filters?.restaurant !== 'all';

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedNavigation />
      <div className={`${isMobile ? 'pt-0 pb-20' : 'pt-20'}`}>
        <NavigationBreadcrumb />
        
        <div className="container-safe py-6 md:py-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                Order History
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Track and manage your food orders
              </p>
            </div>

            {userRole !== 'team_member' && filteredOrders?.length > 0 &&
            <Button
              variant="outline"
              onClick={handleExport}
              loading={isExporting}
              iconName="Download"
              iconPosition="left">

                Export Orders
              </Button>
            }
          </div>

          {/* Filters */}
          <OrderFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
            restaurants={availableRestaurants} />


          {/* Orders List */}
          {filteredOrders?.length === 0 ?
          <div className="bg-card rounded-xl shadow-md">
              <EmptyOrderState
              hasFilters={hasActiveFilters}
              onResetFilters={handleResetFilters} />

            </div> :

          <>
              {/* Desktop Table View */}
              {!isMobile &&
            <div className="bg-card rounded-xl shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-foreground uppercase tracking-wider">
                            Order ID & Date
                          </th>
                          <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-foreground uppercase tracking-wider">
                            Restaurant
                          </th>
                          <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-foreground uppercase tracking-wider">
                            Total
                          </th>
                          <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-foreground uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-foreground uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {filteredOrders?.map((order) =>
                    <OrderTableRow
                      key={order?.orderId}
                      order={order}
                      currencySymbol={currencySymbol}
                      onViewDetails={handleViewDetails}
                      onCancelOrder={handleCancelOrder}
                      onReorder={handleReorder}
                      userRole={userRole} />

                    )}
                      </tbody>
                    </table>
                  </div>
                </div>
            }

              {/* Mobile Card View */}
              {isMobile &&
            <div className="space-y-4">
                  {filteredOrders?.map((order) =>
              <OrderMobileCard
                key={order?.orderId}
                order={order}
                currencySymbol={currencySymbol}
                onViewDetails={handleViewDetails}
                onCancelOrder={handleCancelOrder}
                onReorder={handleReorder}
                userRole={userRole} />

              )}
                </div>
            }

              {/* Results Summary */}
              <div className="mt-6 text-center">
                <p className="text-sm md:text-base text-muted-foreground">
                  Showing {filteredOrders?.length} order{filteredOrders?.length !== 1 ? 's' : ''}
                  {hasActiveFilters && ' (filtered)'}
                </p>
              </div>
            </>
          }
        </div>
      </div>
      {/* Order Details Modal */}
      <OrderDetailsModal
        order={selectedOrder}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currencySymbol={currencySymbol}
        onCancelOrder={handleCancelOrder}
        onReorder={handleReorder}
        userRole={userRole} />

    </div>);

};

export default OrderHistory;