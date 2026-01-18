import React from 'react';
import type { ButtonProps } from './types';

export const Button = ({ children, onClick, variant = 'default', disabled = false }: ButtonProps) => {
  const baseClasses = 'px-4 py-2 text-white rounded';
  
  const variantClasses = {
    default: 'bg-gray-500 hover:bg-gray-600',
    danger: 'bg-red-500 hover:bg-red-600',
  };

  const className = `${baseClasses} ${variantClasses[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`;

  return (
    <button
      onClick={onClick}
      className={className}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
