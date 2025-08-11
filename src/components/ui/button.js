import React from 'react';

export const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const variantStyles = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    outline: 'border border-gray-300 hover:bg-gray-100',
    destructive: 'bg-red-500 text-white hover:bg-red-600'
  };

  return (
    <button 
      className={`
        px-4 
        py-2 
        rounded-md 
        transition-colors 
        focus:outline-none 
        focus:ring-2 
        focus:ring-offset-2 
        ${variantStyles[variant]} 
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};