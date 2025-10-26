import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10 p-4 sm:p-6 border-b border-gray-700">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Personal Finance Manager
        </h1>
      </div>
    </header>
  );
};

export default Header;