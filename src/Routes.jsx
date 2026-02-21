import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import { CountryContextProvider } from "components/navigation/CountryContextProvider";
import NotFound from "pages/NotFound";
import ShoppingCart from './pages/shopping-cart';
import Login from './pages/login';
import OrderHistory from './pages/order-history';
import RestaurantList from './pages/restaurant-list';
import RestaurantMenu from './pages/restaurant-menu';
import Checkout from './pages/checkout';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <CountryContextProvider>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Login />} />
        <Route path="/shopping-cart" element={<ShoppingCart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/order-history" element={<OrderHistory />} />
        <Route path="/restaurant-list" element={<RestaurantList />} />
        <Route path="/restaurant-menu" element={<RestaurantMenu />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </CountryContextProvider>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
