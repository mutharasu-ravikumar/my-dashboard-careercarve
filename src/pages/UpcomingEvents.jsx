import React, { useState } from 'react';
import Popup from '../components/Popup';

const UpcomingEvents = () => {
  const [activePopup, setActivePopup] = useState(null);

  const handleOptionClick = (optionName) => {
    setActivePopup(optionName);
  };

  const closePopup = () => {
    setActivePopup(null);
  };

  const leadershipOptions = [
    {
      id: 'one-on-one',
      title: '1:1 Mentorship Talk',
      description: 'Personal mentorship coaching session',
      icon: '👥'
    },
    {
      id: 'leadership',
      title: 'Leadership Talk',
      description: 'Group leadership development workshop',
      icon: '🎯'
    },
    {
      id: 'industry',
      title: 'Industry Leader Talk',
      description: 'Insights from industry experts',
      icon: '🏆'
    }
  ];

  return (
    <>
      <div className="bg-gray-100 p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-6">Upcoming Events</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {leadershipOptions.map((option) => (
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
        message={`Coming soon: ${activePopup === 'one-on-one' ? '1:1 Mentorship Talk' : 
                  activePopup === 'leadership' ? 'Leadership Talk' : 
                  activePopup === 'industry' ? 'Industry Leader Talk' : 'Event'}`}
      />
    </>
  );
};

export default UpcomingEvents;
