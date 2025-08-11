import React from 'react';

export const Input = ({ 
  type = 'text', 
  className = '', 
  error = false,
  ...props 
}) => (
  <input
    type={type}
    className={`
      w-full 
      px-3 
      py-2 
      border 
      rounded-md 
      focus:outline-none 
      focus:ring-2 
      ${error 
        ? 'border-red-500 focus:ring-red-500' 
        : 'border-gray-300 focus:ring-blue-500'}
      ${className}
    `}
    {...props}
  />
);