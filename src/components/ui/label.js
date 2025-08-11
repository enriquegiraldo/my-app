import React from 'react';

export const Label = ({ 
  children, 
  className = '', 
  required = false,
  ...props 
}) => (
  <label 
    className={`
      block 
      text-sm 
      font-medium 
      text-gray-700 
      mb-2 
      ${className}
    `}
    {...props}
  >
    {children}
    {required && (
      <span className="text-red-500 ml-1">*</span>
    )}
  </label>
);