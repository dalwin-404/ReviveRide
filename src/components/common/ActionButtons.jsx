import React from 'react';
import Button from '../Button';

/**
 * Reusable Action Buttons component
 * Provides consistent action button groups
 * @param {Object} props - Component props
 * @param {Array<{key?: string, label?: string, icon?: React.ComponentType, onClick: Function, variant?: string, size?: string, className?: string, disabled?: boolean, title?: string}>} props.actions - Action buttons array
 * @param {string} props.className - Additional CSS classes
 */
const ActionButtons = ({ actions, className = '' }) => {
  if (!actions || actions.length === 0) return null;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {actions.map((action, index) => {
        if (!action) return null;
        
        const {
          label,
          icon: Icon,
          onClick,
          variant = 'outline',
          size = 'sm',
          className: buttonClassName = '',
          disabled = false,
          title,
          ...props
        } = action;

        return (
          <Button
            key={action.key || index}
            variant={variant}
            size={size}
            onClick={onClick}
            disabled={disabled}
            className={buttonClassName}
            title={title}
            {...props}
          >
            {Icon && <Icon size={16} className={label ? 'mr-2' : ''} />}
            {label}
          </Button>
        );
      })}
    </div>
  );
};

export default ActionButtons;

