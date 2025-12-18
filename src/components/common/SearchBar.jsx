import React from 'react';
import { Search } from 'lucide-react';
import Input from '../Input';

/**
 * Reusable Search Bar component
 * Provides consistent search input with icon
 * @param {Object} props - Component props
 * @param {string} props.value - Search input value (required)
 * @param {Function} props.onChange - Change handler (required)
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.className - Additional CSS classes
 * @param {Function} props.onSearch - Optional search handler for Enter key
 */
const SearchBar = ({ 
  value, 
  onChange, 
  placeholder = 'Search...', 
  className = '',
  onSearch,
  ...props 
}) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && onSearch) {
      e.preventDefault();
      onSearch(value);
    }
  };

  return (
    <div className={`flex-1 relative ${className}`}>
      <Search 
        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" 
        size={20} 
        aria-hidden="true"
      />
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        className="pl-10"
        {...props}
      />
    </div>
  );
};

export default SearchBar;

