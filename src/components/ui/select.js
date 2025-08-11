// src/components/ui/select.js
import React from 'react';

export const Select = ({ 
  children, 
  className = '', 
  value,
  onValueChange,
  ...props 
}) => (
  <div className="relative">
    <select
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      className={`
        w-full 
        px-3 
        py-2 
        border 
        rounded-md 
        focus:outline-none 
        focus:ring-2 
        appearance-none 
        border-gray-300 
        focus:ring-blue-500
        ${className}
      `}
      {...props}
    >
      {children}
    </select>
    <div 
      className="
        pointer-events-none 
        absolute 
        inset-y-0 
        right-0 
        flex 
        items-center 
        px-2 
        text-gray-700
      "
    >
      <svg 
        className="fill-current h-4 w-4" 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 20 20"
      >
        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
      </svg>
    </div>
  </div>
);

// Add these additional exports to match the original import
export const SelectTrigger = ({ children }) => children;

export const SelectValue = ({ placeholder }) => null;

export const SelectContent = ({ children }) => children;

export const SelectItem = ({ children, value, ...props }) => (
  <option value={value} {...props}>
    {children}
  </option>
);