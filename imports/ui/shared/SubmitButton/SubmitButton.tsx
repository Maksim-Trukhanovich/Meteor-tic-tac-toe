import React from 'react';
import type { SubmitButtonProps } from './types';

export const SubmitButton = ({
  loading,
  loadingText,
  children,
  disabled = false,
}: SubmitButtonProps) => {
  return (
    <button
      type="submit"
      className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded text-base font-semibold cursor-pointer transition-transform hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none mt-2"
      disabled={disabled || loading}
    >
      {loading ? loadingText : children}
    </button>
  );
};
