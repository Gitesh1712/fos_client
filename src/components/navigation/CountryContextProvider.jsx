import React, { createContext, useContext, useState, useEffect } from 'react';

const CountryContext = createContext();

export const useCountryContext = () => {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error('useCountryContext must be used within CountryContextProvider');
  }
  return context;
};

export const CountryContextProvider = ({ children }) => {
  const [country, setCountry] = useState('India');
  const [currency, setCurrency] = useState('INR');
  const [currencySymbol, setCurrencySymbol] = useState('₹');

  useEffect(() => {
    const storedCountry = localStorage.getItem('userCountry') || 'India';
    setCountry(storedCountry);
    
    if (storedCountry === 'America') {
      setCurrency('USD');
      setCurrencySymbol('$');
    } else {
      setCurrency('INR');
      setCurrencySymbol('₹');
    }
  }, []);

  const updateCountry = (newCountry) => {
    setCountry(newCountry);
    localStorage.setItem('userCountry', newCountry);
    
    if (newCountry === 'America') {
      setCurrency('USD');
      setCurrencySymbol('$');
    } else {
      setCurrency('INR');
      setCurrencySymbol('₹');
    }
  };

  const value = {
    country,
    currency,
    currencySymbol,
    updateCountry
  };

  return (
    <CountryContext.Provider value={value}>
      {children}
    </CountryContext.Provider>
  );
};

export default CountryContextProvider;