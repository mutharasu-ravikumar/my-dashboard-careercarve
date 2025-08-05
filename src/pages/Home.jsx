import React, { useState } from 'react';
import Popup from '../components/Popup';

const Home = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleButtonClick = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <>
      <div className="bg-gray-100 p-6 rounded-2xl shadow">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Accelerate your career GenZ style!
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Welcome to CareerCarve. Your launchpad for early career success
          </p>
          
          <button
            onClick={handleButtonClick}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Start your journey
          </button>
        </div>
      </div>
      
      <Popup isOpen={isPopupOpen} onClose={closePopup} message="Coming soon: Start your journey" />
    </>
  );
};

export default Home;
