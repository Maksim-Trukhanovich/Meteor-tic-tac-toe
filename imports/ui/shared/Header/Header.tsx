import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '/imports/constants/routes.constants';

export const Header = () => {
  const location = useLocation();

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <span className="text-2xl font-bold text-indigo-600">tic tac toe</span>
        </div>
        <nav className="flex gap-6">
          <Link
            to={ROUTES.HOME}
            className={`text-base font-medium transition-colors ${
              location.pathname === ROUTES.HOME
                ? 'text-indigo-600 border-b-2 border-indigo-600 pb-1'
                : 'text-gray-600 hover:text-indigo-600'
            }`}
          >
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
};
