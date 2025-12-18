import React from 'react';
import Card, { CardBody } from '../Card';

/**
 * Reusable Stats Grid component
 * Provides consistent stats card layout
 * @param {Object} props - Component props
 * @param {Array<{key?: string, label: string, value: string|number, valueColor?: string, subtitle?: string, icon?: React.ComponentType, iconColor?: string}>} props.stats - Stats array (required)
 * @param {1|2|3|4} props.columns - Number of columns (default: 4)
 * @param {string} props.className - Additional CSS classes
 */
const StatsGrid = ({ stats, columns = 4, className = '' }) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns] || gridCols[4]} gap-4 ${className}`}>
      {stats.map((stat, index) => (
        <Card key={stat.key || index}>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.valueColor || 'text-gray-900'}`}>
                  {stat.value}
                </p>
                {stat.subtitle && (
                  <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
                )}
              </div>
              {stat.icon && (
                <div className={`${stat.iconColor || 'text-primary-600'}`}>
                  <stat.icon size={32} aria-hidden="true" />
                </div>
              )}
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  );
};

export default StatsGrid;

