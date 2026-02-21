import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const SearchBar = ({ searchQuery, setSearchQuery, restaurants }) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const searchRef = useRef(null);

  useEffect(() => {
    if (searchQuery?.trim()?.length > 0) {
      const filtered = restaurants?.filter(restaurant =>
          restaurant?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
          restaurant?.cuisine?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        )?.slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(filtered?.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery, restaurants]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSuggestionClick = (restaurant) => {
    setSearchQuery(restaurant?.name);
    setShowSuggestions(false);
  };

  return (
    <div ref={searchRef} className="relative w-full">
      <div className="relative">
        <Input
          type="search"
          placeholder="Search restaurants or cuisines..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          className="pl-12"
        />
        <Icon
          name="Search"
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
      </div>
      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card rounded-lg shadow-xl border border-border z-50 max-h-80 overflow-y-auto">
          {suggestions?.map((restaurant) => (
            <button
              key={restaurant?.id}
              onClick={() => handleSuggestionClick(restaurant)}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-muted transition-base text-left"
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={restaurant?.image}
                  alt={restaurant?.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground line-clamp-1">
                  {restaurant?.name}
                </p>
                <p className="text-xs text-muted-foreground line-clamp-1">
                  {restaurant?.cuisine}
                </p>
              </div>
              <Icon name="ArrowRight" size={16} className="text-muted-foreground flex-shrink-0" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;