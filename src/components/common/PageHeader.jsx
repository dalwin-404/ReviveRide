import React from 'react';

/**
 * Reusable Page Header component
 * Provides consistent page title, description, and action buttons
 * @param {Object} props - Component props
 * @param {string} props.title - Page title (required)
 * @param {string} props.description - Page description
 * @param {React.ReactNode} props.actions - Action buttons or elements
 * @param {string} props.className - Additional CSS classes
 */
const PageHeader = ({ title, description, actions, className = '' }) => {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${className}`}>
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{title}</h1>
        {description && <p className="text-gray-600 mt-1">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}
    </div>
  );
};

export default PageHeader;

