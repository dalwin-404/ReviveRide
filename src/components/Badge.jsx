import React from 'react';
import { getStatusColor, getPriorityColor, capitalize } from '../utils/helpers';

/**
 * Reusable Badge component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Badge content
 * @param {string} props.variant - Badge variant (status, priority, custom)
 * @param {string} props.type - Type for status/priority badges
 * @param {string} props.className - Additional CSS classes
 */
const Badge = ({ children, variant = 'custom', type, className = '', ...props }) => {
  const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
  
  let colorClasses = '';
  if (variant === 'status' && type) {
    colorClasses = getStatusColor(type);
  } else if (variant === 'priority' && type) {
    colorClasses = getPriorityColor(type);
  } else {
    colorClasses = 'bg-gray-100 text-gray-800';
  }
  
  const displayText = children || (type ? capitalize(type) : '');
  const classes = `${baseClasses} ${colorClasses} ${className}`;
  
  return (
    <span className={classes} {...props}>
      {displayText}
    </span>
  );
};

export default Badge;

