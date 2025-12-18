import React from 'react';
import Card, { CardBody } from '../Card';
import Select from '../Select';

/**
 * Reusable Filter Bar component
 * Provides consistent filter UI with search and select filters
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Filter components (required)
 * @param {string} props.className - Additional CSS classes
 */
const FilterBar = ({ children, className = '' }) => {
  return (
    <Card className={className}>
      <CardBody>
        <div className="flex flex-col sm:flex-row gap-4">{children}</div>
      </CardBody>
    </Card>
  );
};

/**
 * Filter Select component
 * @param {Object} props - Component props
 * @param {string} props.label - Select label
 * @param {string} props.value - Selected value (required)
 * @param {Function} props.onChange - Change handler (required)
 * @param {Array<{value: string, label: string}>} props.options - Select options (required)
 * @param {string} props.className - Additional CSS classes
 */
export const FilterSelect = ({ label, value, onChange, options, className = '' }) => {
  return (
    <Select
      label={label}
      value={value}
      onChange={onChange}
      options={options}
      className={`sm:w-48 ${className}`}
    />
  );
};

export default FilterBar;

