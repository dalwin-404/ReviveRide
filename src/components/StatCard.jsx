import React from 'react';

/**
 * Stat Card component for dashboard metrics
 * @param {Object} props - Component props
 * @param {string} props.title - Stat title
 * @param {string|number} props.value - Stat value
 * @param {string} props.subtitle - Optional subtitle
 * @param {React.Component} props.icon - Lucide icon component
 * @param {string} props.color - Color theme (primary, success, warning, danger)
 * @param {string} props.trend - Trend indicator (up, down, neutral)
 * @param {string} props.trendValue - Trend value
 */
const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color = 'primary',
  trend,
  trendValue,
  ...props
}) => {
  // Color theme classes
  const colorClasses = {
    primary: 'bg-primary-50 text-primary-600',
    success: 'bg-green-50 text-green-600',
    warning: 'bg-yellow-50 text-yellow-600',
    danger: 'bg-red-50 text-red-600',
  };
  
  // Trend icon and color
  const getTrendIcon = () => {
    if (trend === 'up') {
      return { icon: '↑', color: 'text-green-600' };
    } else if (trend === 'down') {
      return { icon: '↓', color: 'text-red-600' };
    }
    return null;
  };
  
  const trendInfo = getTrendIcon();
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6" {...props}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && (
            <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
          )}
          {trend && trendValue && trendInfo && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${trendInfo.color}`}>
              <span>{trendInfo.icon}</span>
              <span>{trendValue}</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
            <Icon size={24} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;

