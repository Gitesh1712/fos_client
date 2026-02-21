import React, { useState, useEffect } from 'react';
import RoleBasedNavigation from '../../components/navigation/RoleBasedNavigation';
import NavigationBreadcrumb from '../../components/navigation/NavigationBreadcrumb';
import RestaurantHeader from './components/RestaurantHeader';
import MenuCategorySection from './components/MenuCategorySection';
import CartSummaryPanel from './components/CartSummaryPanel';
import MobileCartButton from './components/MobileCartButton';

const RestaurantMenu = () => {
  const [userRole, setUserRole] = useState('team_member');
  const [userCountry, setUserCountry] = useState('India');
  const [currencySymbol, setCurrencySymbol] = useState('₹');
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole') || 'team_member';
    const storedCountry = localStorage.getItem('userCountry') || 'India';
    setUserRole(storedRole);
    setUserCountry(storedCountry);
    setCurrencySymbol(storedCountry === 'America' ? '$' : '₹');

    const storedCart = localStorage.getItem('cartItems');
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const restaurantData = {
    id: 1,
    name: "Spice Garden Restaurant",
    image: "https://images.unsplash.com/photo-1728809215393-abe444129bef",
    imageAlt: "Modern upscale restaurant interior with warm ambient lighting, wooden tables, elegant place settings, and contemporary decor featuring exposed brick walls",
    cuisine: "North Indian • Chinese • Continental",
    rating: 4.5,
    reviews: "2.5K+",
    deliveryTime: "30-40 min",
    deliveryFee: userCountry === 'America' ? 5 : 50,
    address: userCountry === 'America' ?
    "123 Main Street, Downtown, New York, NY 10001" : "45 MG Road, Connaught Place, New Delhi, Delhi 110001",
    phone: userCountry === 'America' ? "+1 (555) 123-4567" : "+91 98765 43210",
    features: ["Free Delivery", "Accepts Cards", "Vegetarian Options", "Fast Service"]
  };

  const menuItems = [
  {
    id: 1,
    name: "Paneer Tikka Masala",
    description: "Grilled cottage cheese cubes in rich creamy tomato gravy with aromatic spices and herbs",
    price: userCountry === 'America' ? 12 : 350,
    image: "https://images.unsplash.com/photo-1730280835389-893d620cf70e",
    imageAlt: "Vibrant orange-red paneer tikka masala curry in white ceramic bowl garnished with fresh cream swirl and cilantro leaves on dark wooden table",
    category: "Main Course",
    isVegetarian: true,
    isSpicy: true,
    rating: 4.6,
    customizations: ["Extra Spicy", "Mild", "Extra Gravy"]
  },
  {
    id: 2,
    name: "Chicken Biryani",
    description: "Fragrant basmati rice layered with tender chicken pieces, aromatic spices, and saffron",
    price: userCountry === 'America' ? 15 : 420,
    image: "https://images.unsplash.com/photo-1728745118630-fc6793f4afd8",
    imageAlt: "Golden yellow chicken biryani with visible rice grains, tender chicken pieces, fried onions, and fresh mint leaves in traditional copper serving dish",
    category: "Main Course",
    isVegetarian: false,
    isSpicy: true,
    rating: 4.8,
    customizations: ["Raita", "Extra Chicken", "Boiled Egg"]
  },
  {
    id: 3,
    name: "Vegetable Spring Rolls",
    description: "Crispy golden rolls filled with fresh vegetables, served with sweet chili sauce",
    price: userCountry === 'America' ? 8 : 180,
    image: "https://images.unsplash.com/photo-1499863005948-8bb96abc44d3",
    imageAlt: "Four crispy golden-brown vegetable spring rolls arranged on white rectangular plate with small bowl of red sweet chili dipping sauce and garnished with fresh herbs",
    category: "Appetizers",
    isVegetarian: true,
    isSpicy: false,
    rating: 4.3,
    customizations: ["Extra Sauce", "Spicy Sauce"]
  },
  {
    id: 4,
    name: "Tandoori Chicken",
    description: "Succulent chicken marinated in yogurt and spices, cooked in traditional clay oven",
    price: userCountry === 'America' ? 14 : 380,
    image: "https://images.unsplash.com/photo-1697155836250-e3ba3a24fbd5",
    imageAlt: "Charred red-orange tandoori chicken pieces on black slate plate with visible grill marks, garnished with lemon wedges, sliced onions, and fresh mint leaves",
    category: "Appetizers",
    isVegetarian: false,
    isSpicy: true,
    rating: 4.7,
    customizations: ["Half", "Full", "Extra Spicy"]
  },
  {
    id: 5,
    name: "Dal Makhani",
    description: "Creamy black lentils slow-cooked with butter, cream, and aromatic spices overnight",
    price: userCountry === 'America' ? 10 : 280,
    image: "https://images.unsplash.com/photo-1680359869925-1efb91d82159",
    imageAlt: "Dark brown creamy dal makhani in traditional copper bowl with butter swirl on top, garnished with cream and cilantro, served with naan bread on side",
    category: "Main Course",
    isVegetarian: true,
    isSpicy: false,
    rating: 4.5,
    customizations: ["Extra Butter", "Less Cream"]
  },
  {
    id: 6,
    name: "Hakka Noodles",
    description: "Stir-fried noodles with fresh vegetables in Indo-Chinese style with soy sauce",
    price: userCountry === 'America' ? 11 : 250,
    image: "https://images.unsplash.com/photo-1733907557440-e8f8e179cd56",
    imageAlt: "Colorful hakka noodles with visible strands of noodles, mixed vegetables including bell peppers, carrots, and cabbage in white bowl with chopsticks",
    category: "Main Course",
    isVegetarian: true,
    isSpicy: false,
    rating: 4.4,
    customizations: ["Chicken", "Prawns", "Extra Spicy"]
  },
  {
    id: 7,
    name: "Gulab Jamun",
    description: "Soft milk-solid dumplings soaked in rose-flavored sugar syrup, served warm",
    price: userCountry === 'America' ? 6 : 120,
    image: "https://images.unsplash.com/photo-1681476747916-8a8fc7e2001e",
    imageAlt: "Three dark brown spherical gulab jamun desserts in white ceramic bowl with glossy sugar syrup, garnished with crushed pistachios and silver leaf",
    category: "Desserts",
    isVegetarian: true,
    isSpicy: false,
    rating: 4.6,
    customizations: ["Ice Cream", "Extra Syrup"]
  },
  {
    id: 8,
    name: "Kulfi Falooda",
    description: "Traditional Indian ice cream with vermicelli, rose syrup, and basil seeds",
    price: userCountry === 'America' ? 7 : 150,
    image: "https://images.unsplash.com/photo-1730565102900-2b52ea90d7a3",
    imageAlt: "Tall glass of layered kulfi falooda dessert with white kulfi ice cream on top, pink rose syrup, vermicelli noodles, and basil seeds, garnished with nuts",
    category: "Desserts",
    isVegetarian: true,
    isSpicy: false,
    rating: 4.7,
    customizations: ["Extra Kulfi", "Dry Fruits"]
  },
  {
    id: 9,
    name: "Masala Chai",
    description: "Traditional Indian spiced tea brewed with milk, cardamom, ginger, and aromatic spices",
    price: userCountry === 'America' ? 4 : 60,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1edae3c66-1765129892610.png",
    imageAlt: "Steaming cup of golden-brown masala chai in traditional clay cup on wooden saucer with visible steam, cinnamon stick, and cardamom pods on side",
    category: "Beverages",
    isVegetarian: true,
    isSpicy: false,
    rating: 4.5,
    customizations: ["Extra Strong", "Less Sugar", "Ginger"]
  },
  {
    id: 10,
    name: "Mango Lassi",
    description: "Refreshing yogurt-based drink blended with sweet mango pulp and cardamom",
    price: userCountry === 'America' ? 5 : 100,
    image: "https://images.unsplash.com/photo-1619898804188-e7bad4bd2127",
    imageAlt: "Tall glass of creamy orange-yellow mango lassi with frothy top, garnished with fresh mango slice and mint leaf, condensation on glass surface",
    category: "Beverages",
    isVegetarian: true,
    isSpicy: false,
    rating: 4.8,
    customizations: ["Sweet", "Salted", "Extra Thick"]
  }];


  const categorizedMenu = menuItems?.reduce((acc, item) => {
    if (!acc?.[item?.category]) {
      acc[item.category] = [];
    }
    acc?.[item?.category]?.push(item);
    return acc;
  }, {});

  const handleAddToCart = (item, quantity) => {
    const existingItemIndex = cartItems?.findIndex((cartItem) => cartItem?.id === item?.id);

    if (existingItemIndex !== -1) {
      const updatedCart = [...cartItems];
      updatedCart[existingItemIndex].quantity += quantity;
      setCartItems(updatedCart);
    } else {
      setCartItems([...cartItems, { ...item, quantity }]);
    }
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }

    const updatedCart = cartItems?.map((item) =>
    item?.id === itemId ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
  };

  const handleRemoveItem = (itemId) => {
    const updatedCart = cartItems?.filter((item) => item?.id !== itemId);
    setCartItems(updatedCart);
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedNavigation />
      <div className="pt-16 pb-20 lg:pb-8">
        <NavigationBreadcrumb />
        
        <div className="container-safe">
          <RestaurantHeader restaurant={restaurantData} currencySymbol={currencySymbol} />

          <div className="flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-10">
            <div className="flex-1 min-w-0">
              {Object.entries(categorizedMenu)?.map(([category, items]) =>
              <MenuCategorySection
                key={category}
                category={category}
                items={items}
                onAddToCart={handleAddToCart}
                userRole={userRole}
                currencySymbol={currencySymbol} />

              )}
            </div>

            <div className="hidden lg:block lg:w-96 flex-shrink-0">
              <CartSummaryPanel
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                userRole={userRole}
                currencySymbol={currencySymbol} />

            </div>
          </div>
        </div>
      </div>
      <MobileCartButton
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        userRole={userRole}
        currencySymbol={currencySymbol} />

    </div>);

};

export default RestaurantMenu;