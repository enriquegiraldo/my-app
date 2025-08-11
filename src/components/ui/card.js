import React from 'react';

export const Card = ({ children, className = '', ...props }) => (
  <div 
    className={`
      border 
      rounded-lg 
      shadow-sm 
      bg-white 
      ${className}
    `} 
    {...props}
  >
    {children}
  </div>
);

export const CardHeader = ({ children, className = '', ...props }) => (
  <div 
    className={`
      px-4 
      py-3 
      border-b 
      border-gray-200 
      ${className}
    `} 
    {...props}
  >
    {children}
  </div>
);

export const CardTitle = ({ children, className = '', ...props }) => (
  <h2 
    className={`
      text-xl 
      font-semibold 
      text-gray-800 
      ${className}
    `} 
    {...props}
  >
    {children}
  </h2>
);

export const CardContent = ({ children, className = '', ...props }) => (
  <div 
    className={`
      p-4 
      ${className}
    `} 
    {...props}
  >
    {children}
  </div>
);