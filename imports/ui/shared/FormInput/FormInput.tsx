import React from 'react';
import type { FormInputProps } from './types';

export const FormInput = ({
  id,
  name,
  type,
  label,
  value,
  onChange,
  required = false,
  disabled = false,
  minLength,
}: FormInputProps) => {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-medium text-gray-700 text-sm">
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        minLength={minLength}
        className="p-3 border border-gray-300 rounded text-base transition-colors focus:outline-none focus:border-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
      />
    </div>
  );
};
