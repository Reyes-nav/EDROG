import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-xl z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* Logo con Imagen */}
        <a href="#inicio" className="flex items-center gap-2 group">
          <img 
            src="/images/logo.png" 
            alt="EDROG Logo" 
            className="h-12 w-auto transition-transform group-hover:scale-105"
          />
        </a>

        <div className="hidden md:flex items-center gap-8 font-bold text-gray-600">
          <a href="#inicio" className="hover:text-blue-700 transition text-sm uppercase tracking-wider">Inicio</a>
          <a href="#servicios" className="hover:text-blue-700 transition text-sm uppercase tracking-wider">Servicios</a>
          <a href="#contacto" className="bg-blue-900 text-white px-6 py-3 rounded-full font-bold hover:bg-black transition shadow-lg text-sm">
            Cotizar Proyecto
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;