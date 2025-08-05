import React, { useState } from "react";
import Popup from '../components/Popup';

const SkillMastery = () => {
  const [activePopup, setActivePopup] = useState(null);

  const handleOptionClick = (optionName) => {
    setActivePopup(optionName);
  };

  const closePopup = () => {
    setActivePopup(null);
  };

  const skillOptions = [
    {
      id: 'resume-building',
      title: 'Resume Building',
      description: 'Create compelling resumes',
      icon: '📄'
    },
    {
      id: 'gd-preparation',
      title: 'GD Preparation',
      description: 'Group discussion skills',
      icon: '💬'
    },
    {
      id: 'interview-prep',
      title: 'Personal Interview Preparation',
      description: 'Ace your interviews',
      icon: '🎤'
    }
  ];

  return (
    <>
      <div className="bg-gray-100 p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-6">Skill Mastery</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skillOptions.map((option) => (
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
        message={`Coming soon: ${activePopup === 'resume-building' ? 'Resume Building' : 
                  activePopup === 'gd-preparation' ? 'GD Preparation' : 
                  activePopup === 'interview-prep' ? 'Personal Interview Preparation' : 'Skill'}`}
      />
    </>
  );
};

export default SkillMastery;
