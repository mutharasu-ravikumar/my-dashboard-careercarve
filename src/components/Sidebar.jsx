import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaStar, FaBriefcase, FaCalendarAlt } from 'react-icons/fa';
import careercarveLogo from '../assets/careercarve_logo.png';
import careercarveTextLogo from '../assets/careercarve_text_logo.webp';

const Sidebar = ({ onStateChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const sidebarRef = useRef(null);

  
  const menuItems = [
    { name: 'Home', path: '/', icon: <FaHome /> },
    { name: 'Skill Mastery', path: '/skills', icon: <FaStar /> },
    { name: 'Employment', path: '/employment', icon: <FaBriefcase /> },
    { name: 'Upcoming Events', path: '/events', icon: <FaCalendarAlt /> },
  ];

  // Notify parent component when sidebar state changes
  useEffect(() => {
    if (onStateChange) {
      onStateChange(isOpen);
    }
  }, [isOpen, onStateChange]);

  // ✅ Close sidebar on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle menu item click - close sidebar if expanded
  const handleMenuItemClick = () => {
    console.log("clicked");
    if (isOpen) {
      setIsOpen(false);
    }
  };

  return (
    <div
      ref={sidebarRef}
      className={`bg-white-100 text-gray-800 transition-all duration-300 fixed top-0 left-0 h-screen z-30 ${
        isOpen ? 'w-56' : 'w-14'
      }`}
      onClick={() => isOpen?setIsOpen(false):setIsOpen(true)} // toggle open when sidebar clicked
    >
      <div className="flex flex-col items-start justify-start h-full py-4 space-y-4">
        {/* Logo Section */}
        <div className="w-full px-4 py-2">
          {isOpen ? (
            <img 
              src={careercarveTextLogo} 
              alt="Career Carve" 
              className="h-8 w-auto"
            />
          ) : (
            <img 
              src={careercarveLogo} 
              alt="Career Carve" 
              className="h-8 w-8 mx-auto"
            />
          )}
        </div>
        
        <ul className="w-full">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                onClick={handleMenuItemClick}
                className={`flex items-center px-4 py-2 hover:bg-gray-200 transition-colors ${
                  location.pathname === item.path ? 'bg-blue-100 text-blue-700 border-r-2 border-blue-500' : 'text-gray-700'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {isOpen && <span className="ml-3 font-medium">{item.name}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
