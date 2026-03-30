import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppFloat = () => {
  const handleDirect = () => {
    // Usamos el mismo estándar de codificación segura que en el formulario
    const msj = encodeURIComponent("Hola EDROG, me gustaria recibir mas informacion sobre sus servicios.");
    window.open(`https://wa.me/527561188755?text=${msj}`, '_blank');
  };

  return (
    <button 
      onClick={handleDirect}
      className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl shadow-green-400/50 hover:bg-green-600 hover:scale-110 transition-all group flex items-center gap-2 px-4"
    >
      {/* El icono siempre visible */}
      <MessageCircle size={28} />
      
      {/* Texto que se expande al pasar el mouse (Efecto Senior UX) */}
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap text-sm">
        ¿Dudas? Chatea con nosotros
      </span>
    </button>
  );
};

export default WhatsAppFloat;