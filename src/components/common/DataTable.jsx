import React from 'react';
import Card, { CardHeader, CardBody } from '../Card';
import EmptyState from './EmptyState';

/**
 * Reusable Data Table component
 * Provides consistent table structure with headers, rows, and empty states
 * @param {Object} props - Component props
 * @param {string} props.title - Table title (required)
 * @param {number} props.count - Item count to display
 * @param {Array<{key: string, label: string, className?: string}>} props.columns - Table columns (required)
 * @param {Array} props.data - Table data array (required)
 * @param {Function} props.renderRow - Function to render table row (required)
 * @param {string} props.emptyMessage - Empty state message
 * @param {string} props.emptyDescription - Empty state description
 * @param {string} props.className - Additional CSS classes
 * @param {React.ReactNode} props.headerActions - Actions to display in header
 */
const DataTable = ({ 
  title, 
  count, 
  columns, 
  data, 
  renderRow, 
  emptyMessage = 'No data found',
  emptyDescription,
  className = '',
  headerActions,
}) => {
  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            {title}
            {count !== undefined && <span className="ml-2 text-gray-500">({count})</span>}
          </h2>
          {headerActions && <div className="flex items-center gap-2">{headerActions}</div>}
        </div>
      </CardHeader>
      <CardBody>
        {data.length === 0 ? (
          <EmptyState message={emptyMessage} description={emptyDescription} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  {columns.map((column, index) => (
                    <th
                      key={column.key || index}
                      className={`text-left py-3 px-4 text-sm font-semibold text-gray-700 ${column.className || ''}`}
                    >
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr
                    key={item.id || index}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    {renderRow(item, index)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardBody>
    </Card>
  );
};

export default DataTable;

