import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import SkillMastery from './pages/SkillMastery';
import Employment from './pages/Employment';
import UpcomingEvents from './pages/UpcomingEvents';
import Home from './pages/Home';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex">
      <Sidebar onStateChange={setSidebarOpen} />
      <div 
        className={`flex-1 bg-gray-100 min-h-screen transition-all duration-300 ${
          sidebarOpen ? 'ml-56 blur-sm' : 'ml-14'
        }`}
      >
        <Header />
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/skills" element={<SkillMastery />} />
            <Route path="/employment" element={<Employment />} />
            <Route path="/events" element={<UpcomingEvents />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default App;
