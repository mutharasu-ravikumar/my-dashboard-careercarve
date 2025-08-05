import React, { useState } from 'react';
import Popup from '../components/Popup';

const Employment = () => {
  const [activePopup, setActivePopup] = useState(null);

  const handleOptionClick = (optionName) => {
    setActivePopup(optionName);
  };

  const closePopup = () => {
    setActivePopup(null);
  };

  const employmentOptions = [
    {
      id: 'live-projects',
      title: 'Live Project Opportunities',
      description: 'Real-world project experience',
      icon: '🚀'
    },
    {
      id: 'gig-internship',
      title: 'Gig Internship Opportunities',
      description: 'Flexible short-term internships',
      icon: '⚡'
    },
    {
      id: 'internship',
      title: 'Internship Opportunities',
      description: 'Traditional internship programs',
      icon: '🎓'
    },
    {
      id: 'full-time',
      title: 'Full Time Job Opportunities',
      description: 'Permanent career positions',
      icon: '💼'
    }
  ];

  return (
    <>
      <div className="bg-gray-100 p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-6">Employment</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {employmentOptions.map((option) => (
            <div
              key={option.id}
              className="bg-white p-4 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
              onClick={() => handleOptionClick(option.id)}
            >
              <div className="text-3xl mb-3">{option.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {option.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {option.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      <Popup 
        isOpen={activePopup !== null} 
        onClose={closePopup}
        message={`Coming soon: ${activePopup === 'live-projects' ? 'Live Project Opportunities' : 
                  activePopup === 'gig-internship' ? 'Gig Internship Opportunities' : 
                  activePopup === 'internship' ? 'Internship Opportunities' : 
                  activePopup === 'full-time' ? 'Full Time Job Opportunities' : 'Opportunity'}`}
      />
    </>
  );
};

export default Employment;
