import React, { useState } from 'react';

export const Tabs = ({ 
  children, 
  defaultValue, 
  onValueChange, 
  value: controlledValue, 
  className = '',
  ...props 
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  
  const currentValue = controlledValue !== undefined 
    ? controlledValue 
    : internalValue;

  const handleValueChange = (newValue) => {
    // If not a controlled component, update internal state
    if (controlledValue === undefined) {
      setInternalValue(newValue);
    }
    
    // Call onValueChange if provided
    if (onValueChange && typeof onValueChange === 'function') {
      onValueChange(newValue);
    }
  };

  return (
    <div 
      className={`w-full ${className}`} 
      {...props}
    >
      {React.Children.map(children, child => 
        React.cloneElement(child, { 
          activeValue: currentValue, 
          onValueChange: handleValueChange 
        })
      )}
    </div>
  );
};

export const Table = ({ 
  children, 
  className = '',
  ...props 
}) => (
  <div 
    className={`w-full border rounded-md ${className}`} 
    {...props}
  >
    {children}
  </div>
);

export const TableHeader = ({ 
  children, 
  className = '',
  ...props 
}) => (
  <div 
    className={`bg-gray-100 ${className}`} 
    {...props}
  >
    {children}
  </div>
);

export const TableHead = ({ 
  children, 
  className = '',
  ...props 
}) => (
  <div 
    className={`
      px-4 
      py-2 
      text-left 
      font-medium 
      text-gray-600 
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);

export const TableRow = ({ 
  children, 
  className = '',
  ...props 
}) => (
  <div 
    className={`
      flex 
      border-b 
      last:border-b-0 
      hover:bg-gray-50 
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);

export const TableBody = ({ 
  children, 
  className = '',
  ...props 
}) => (
  <div 
    className={`${className}`} 
    {...props}
  >
    {children}
  </div>
);

export const TableCell = ({ 
  children, 
  className = '',
  ...props 
}) => (
  <div 
    className={`
      px-4 
      py-2 
      text-sm 
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);