import React from 'react';

// Componente de Icono SVG para evitar errores de librería
const IconWrapper = ({ children }) => (
  <div className="bg-blue-950/30 p-3 rounded-2xl border border-blue-500/20 text-blue-500 transition-colors">
    {children}
  </div>
);

const Footer = () => {
  return (
    <footer className="relative bg-[#020617] text-gray-400 py-24 mt-20 border-t border-white/5 font-[Inter] overflow-hidden text-left">
      
      {/* Luces de fondo estilo Hero */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-600/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-20 z-10">
        
        {/* Columna 1: Branding */}
        <div className="space-y-8 text-left">
          <div className="flex flex-col">
            <span className="text-4xl font-[Montserrat] font-black text-white tracking-tighter uppercase leading-none">
              EDROG
            </span>
            <div className="flex items-center gap-2 mt-3 text-blue-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">
                A tu medida.
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-justify text-gray-500 font-light max-w-sm">
            Liderando la arquitectura de software en el estado de Guerrero. Desarrollamos infraestructuras digitales de alto rendimiento enfocadas en la optimización comercial.
          </p>
        </div>

        {/* Columna 2: Sede */}
        <div className="space-y-8 text-left">
          <h4 className="text-white font-[Outfit] text-xs font-black uppercase tracking-[0.3em] flex items-center gap-3">
            <span className="w-10 h-[2px] bg-blue-600"></span> 
            Ubicación Estratégica
          </h4>
          <div className="flex items-start gap-5">
            <IconWrapper>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </IconWrapper>
            <div className="space-y-1">
              <p className="text-white font-bold text-base tracking-tight font-[Outfit]">Chilapa de Álvarez, Guerrero</p>
              <p className="text-[10px] text-gray-600 uppercase font-black tracking-widest flex items-center gap-2">
                Cobertura Estatal Integral
              </p>
            </div>
          </div>
        </div>

        {/* Columna 3: Directorio */}
        <div className="space-y-8 text-left">
          <h4 className="text-white font-[Outfit] text-xs font-black uppercase tracking-[0.3em] flex items-center gap-3">
            <span className="w-10 h-[2px] bg-indigo-500"></span> 
            Directorio
          </h4>
          <nav className="grid grid-cols-1 gap-5 text-[11px] font-black uppercase tracking-[0.2em]">
            <a href="#inicio" className="text-gray-500 hover:text-white transition-all duration-300 flex items-center justify-between border-b border-white/5 pb-2">
              Inicio <span>↗</span>
            </a>
            <a href="#servicios" className="text-gray-500 hover:text-white transition-all duration-300 flex items-center justify-between border-b border-white/5 pb-2">
              Servicios <span>↗</span>
            </a>
            <a href="#contacto" className="text-gray-500 hover:text-white transition-all duration-300 flex items-center justify-between border-b border-white/5 pb-2">
              Contacto <span>↗</span>
            </a>
            <a 
              href="https://facebook.com/TU_PAGINA" 
              target="_blank" 
              rel="noreferrer"
              className="text-blue-500 hover:text-blue-400 transition-all flex items-center gap-2 pt-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              Facebook_Oficial
            </a>
          </nav>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="relative max-w-7xl mx-auto px-6 mt-28 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 z-10 text-center md:text-left">
        <div className="flex flex-col gap-1">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-700">
            © {new Date().getFullYear()} EDROG 
          </p>
          <p className="text-[9px] text-gray-800 tracking-[0.2em] uppercase">Software hecho por EDROG</p>
        </div>
        
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/5">
              <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 text-left">EDROG: Evolución</span>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;