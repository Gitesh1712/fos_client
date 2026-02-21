// import React, { useState, useEffect } from 'react';
// import RoleBasedNavigation from '../../components/navigation/RoleBasedNavigation';
// import NavigationBreadcrumb from '../../components/navigation/NavigationBreadcrumb';
// import { useCountryContext } from '../../components/navigation/CountryContextProvider';
// import RestaurantCard from './components/RestaurantCard';
// import RestaurantSkeleton from './components/RestaurantSkeleton';
// import EmptyState from './components/EmptyState';

// const RestaurantList = () => {
//   const { country } = useCountryContext();
//   const [loading, setLoading] = useState(true);
//   const [restaurants, setRestaurants] = useState([]);

//   const allRestaurants = [
//     {
//       id: 1,
//       restaurant_name: "Spice Garden",
//       location: "Sector 18, Noida",
//       rating: 4.5,
//       rating_count: 1240,
//       photo_url: "https://img.rocket.new/generatedImages/rocket_gen_img_15f7fdcf6-1765260335762.png",
//       country: "India"
//     },
//     {
//       id: 2,
//       restaurant_name: "Dragon Wok",
//       location: "DLF Mall, Noida",
//       rating: 4.3,
//       rating_count: 860,
//       photo_url: "https://images.unsplash.com/photo-1564119778592-4ba489af7ecb",
//       country: "India"
//     },
//     {
//       id: 3,
//       restaurant_name: "Pasta Paradise",
//       location: "Connaught Place, Delhi",
//       rating: 4.7,
//       rating_count: 1560,
//       photo_url: "https://img.rocket.new/generatedImages/rocket_gen_img_182b1bcd7-1766938100744.png",
//       country: "India"
//     },
//     {
//       id: 4,
//       restaurant_name: "Burger Boulevard",
//       location: "Brooklyn, New York",
//       rating: 4.4,
//       rating_count: 2100,
//       photo_url: "https://images.unsplash.com/photo-1618670708336-2df80fdd0ecb",
//       country: "America"
//     }
//   ];

//   useEffect(() => {
//     setLoading(true);

//     setTimeout(() => {
//       const countryRestaurants = allRestaurants.filter(
//         (r) => r.country === country
//       );
//       setRestaurants(countryRestaurants);
//       setLoading(false);
//     }, 1000);
//   }, [country]);

//   return (
//     <div className="min-h-screen bg-background pb-20 lg:pb-8">
//       <RoleBasedNavigation />

//       <div className="pt-20 lg:pt-24">
//         <NavigationBreadcrumb />

//         <div className="container-safe py-6 md:py-8 lg:py-10">
//           <div className="mb-6">
//             <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
//               Restaurants in {country}
//             </h1>
//             <p className="text-sm md:text-base text-muted-foreground">
//               {loading ? 'Loading...' : `${restaurants.length} restaurants available`}
//             </p>
//           </div>

//           {loading ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
//               {[1, 2, 3, 4, 5, 6].map((i) => (
//                 <RestaurantSkeleton key={i} />
//               ))}
//             </div>
//           ) : restaurants.length === 0 ? (
//             <EmptyState />
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
//               {restaurants.map((restaurant) => (
//                 <RestaurantCard
//                   key={restaurant.id}
//                   restaurant={restaurant}
//                 />
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RestaurantList;
import React, { useState, useEffect } from 'react';
import RoleBasedNavigation from '../../components/navigation/RoleBasedNavigation';
import NavigationBreadcrumb from '../../components/navigation/NavigationBreadcrumb';
import RestaurantCard from './components/RestaurantCard';
import RestaurantSkeleton from './components/RestaurantSkeleton';
import EmptyState from './components/EmptyState';

const RestaurantList = () => {
  const baseURL = import.meta.env.VITE_API_URL;
  const [loading, setLoading] = useState(true);
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    const fetchRestaurants = async () => {
      setLoading(true);

      try {
        const token = sessionStorage.getItem('authToken');

        const response = await fetch(
          `${baseURL}/pvt/restrt-list`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (data?.code === '1000' && Array.isArray(data?.list)) {
          const mappedRestaurants = data.list.map((item) => ({
            id: item.id,
            restaurant_name: item.name,
            location: item.location,
            rating: item.rating,
            rating_count: item.ratingCount,
            photo_url:
              item.photoUrl ||
              item.logoUrl ||
              'https://via.placeholder.com/400x300?text=Restaurant',
          }));

          setRestaurants(mappedRestaurants);
        } else {
          setRestaurants([]);
        }
      } catch (error) {
        console.error('Failed to fetch restaurant list:', error);
        setRestaurants([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-8">
      <RoleBasedNavigation />

      <div className="pt-20 lg:pt-24">
        <NavigationBreadcrumb />

        <div className="container-safe py-6 md:py-8 lg:py-10">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
              Restaurants
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              {loading ? 'Loading...' : `${restaurants.length} restaurants available`}
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <RestaurantSkeleton key={i} />
              ))}
            </div>
          ) : restaurants.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
              {restaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantList;
