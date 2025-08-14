import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Home from './pages/Home';
import About from './pages/About';
import DireitoCivil from './pages/DireitoCivil';
// Import other pages as they're created

const AppRoutes = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/direito-civil" element={<DireitoCivil />} />
        {/* Add other routes as pages are created */}
      </Routes>
    </div>
  );
};

export default AppRoutes;