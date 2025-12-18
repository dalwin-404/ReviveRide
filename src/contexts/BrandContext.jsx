import React, { createContext, useContext } from 'react';
import { useBrandData } from '../hooks/useBrandData';

const BrandContext = createContext(null);

/**
 * Brand Provider Component
 * Provides brand data throughout the application
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 * @param {string} props.domain - Domain to fetch brand data for
 */
export const BrandProvider = ({ children, domain = 'reviveride.com' }) => {
  const brandData = useBrandData(domain);

  return (
    <BrandContext.Provider value={brandData}>{children}</BrandContext.Provider>
  );
};

/**
 * Custom hook to access brand context
 * @returns {Object} Brand data from context
 * @throws {Error} If used outside BrandProvider
 */
export const useBrand = () => {
  const context = useContext(BrandContext);
  if (!context) {
    throw new Error('useBrand must be used within BrandProvider');
  }
  return context;
};
