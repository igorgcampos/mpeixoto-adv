import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/layout/Header';
import Home from './pages/Home';
import About from './pages/About';
import DireitoCivil from './pages/DireitoCivil';
import DireitoTributario from './pages/DireitoTributario';
import DireitoEmpresarial from './pages/DireitoEmpresarial';
import DireitoTrabalhista from './pages/DireitoTrabalhista';
import DireitoImobiliario from './pages/DireitoImobiliario';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/direito-civil" element={<DireitoCivil />} />
        <Route path="/direito-tributario" element={<DireitoTributario />} />
        <Route path="/direito-empresarial" element={<DireitoEmpresarial />} />
        <Route path="/direito-trabalhista" element={<DireitoTrabalhista />} />
        <Route path="/direito-imobiliario" element={<DireitoImobiliario />} />
      </Routes>
    </div>
  );
}

export default App;