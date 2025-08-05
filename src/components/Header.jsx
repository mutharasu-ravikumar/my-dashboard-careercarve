import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex justify-end items-center">
        {/* Left side - empty for now */}
        {/* <div className="flex items-center">
          <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
        </div> */}
        
        {/* Profile Icon */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <button className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors">
              <svg 
                className="w-6 h-6 text-gray-600" 
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path 
                  fillRule="evenodd" 
                  d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" 
                  clipRule="evenodd" 
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 