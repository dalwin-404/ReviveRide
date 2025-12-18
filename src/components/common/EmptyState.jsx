import React from 'react';
import { Inbox } from 'lucide-react';

/**
 * Reusable Empty State component
 * Provides consistent empty state UI
 * @param {Object} props - Component props
 * @param {string} props.message - Empty state message
 * @param {string} props.description - Empty state description
 * @param {React.ComponentType} props.icon - Icon component
 * @param {React.ReactNode} props.action - Action button or element
 * @param {string} props.className - Additional CSS classes
 */
const EmptyState = ({ 
  message = 'No data found', 
  description,
  icon: Icon = Inbox,
  action,
  className = '' 
}) => {
  return (
    <div className={`text-center py-12 ${className}`}>
      <Icon className="mx-auto mb-4 text-gray-400" size={48} aria-hidden="true" />
      <p className="text-gray-500 text-lg font-medium mb-1">{message}</p>
      {description && <p className="text-sm text-gray-400 mt-1">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export default EmptyState;

