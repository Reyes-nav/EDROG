import React, { useState } from 'react';
import { User, MapPin, Briefcase, Code } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ nombre: '', ubicacion: '', negocio: '', servicio: 'Página Web' });

  const contactar = (numero) => {
    if(!formData.nombre || !formData.negocio) return alert("Por favor, ingresa tu nombre y negocio para darte una mejor atención.");

    // Estructura de mensaje: Usamos %0A para saltos de línea seguros (evita el símbolo )
    const textoMensaje = 
      `Hola *EDROG*, vengo de su pagina web oficial.` + `%0A%0A` +
      `*MIS DATOS:*` + `%0A` +
      `--------------------------------` + `%0A` +
      `Nombre: ${formData.nombre}` + `%0A` +
      `Ubicacion: ${formData.ubicacion}` + `%0A` +
      `Negocio: ${formData.negocio}` + `%0A` +
      `Interes: ${formData.servicio}` + `%0A` +
      `--------------------------------` + `%0A%0A` +
      `*ME GUSTARIA RECIBIR INFORMACION SOBRE:*` + `%0A` +
      `- Cual es el precio base o estimado?` + `%0A` +
      `- Como es el proceso de trabajo/funcionamiento?` + `%0A` +
      `- Que tiempo de entrega manejan?` + `%0A%0A` +
      `Quedo a la espera de su respuesta. Gracias!`;

    // Abrimos directamente con el texto ya formateado
    window.open(`https://wa.me/${numero}?text=${textoMensaje}`, '_blank');
  };

  return (
    <section id="contacto" className="py-24 bg-blue-50/50 font-[Inter]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-blue-200/50 border border-white overflow-hidden grid lg:grid-cols-5">
          
          <div className="lg:col-span-2 bg-blue-900 p-12 text-white flex flex-col justify-center">
            <h2 className="text-4xl mb-6 font-[Montserrat] font-black uppercase leading-[1.1]">Inicia tu proyecto</h2>
            <p className="text-blue-100 mb-8 leading-relaxed text-justify font-light">
              Analizamos tus necesidades y te entregamos un presupuesto ajustado a la realidad de tu negocio en Guerrero.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-blue-200 text-[10px] font-black tracking-[0.3em] uppercase text-left">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]"></div> 
                Soporte Directo
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 p-12 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative">
                <User className="absolute left-4 top-4 text-gray-400" size={18} />
                <input className="input-ui !pl-12" placeholder="Tu Nombre" onChange={e => setFormData({...formData, nombre: e.target.value})} />
              </div>
              <div className="relative">
                <MapPin className="absolute left-4 top-4 text-gray-400" size={18} />
                <input className="input-ui !pl-12" placeholder="Tu Ubicación" onChange={e => setFormData({...formData, ubicacion: e.target.value})} />
              </div>
            </div>
            <div className="relative">
              <Briefcase className="absolute left-4 top-4 text-gray-400" size={18} />
              <input className="input-ui !pl-12" placeholder="Giro de tu Negocio" onChange={e => setFormData({...formData, negocio: e.target.value})} />
            </div>
            <div className="relative">
              <Code className="absolute left-4 top-4 text-gray-400" size={18} />
              <select className="input-ui !pl-12 cursor-pointer appearance-none bg-white font-semibold text-gray-700" onChange={e => setFormData({...formData, servicio: e.target.value})}>
                <option>Página Web Profesional</option>
                <option>Punto de Venta / Inventario</option>
                <option>Chatbot Inteligente</option>
                <option>Sistema a Medida</option>
              </select>
            </div>

            <div className="pt-8 border-t border-gray-100">
              <p className="text-center text-[10px] font-black tracking-[0.4em] text-gray-400 mb-6 uppercase">Consultar con un Ingeniero:</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => contactar("527561188755")} 
                  className="btn-ui !bg-blue-950 !text-white !w-full hover:!bg-black font-black uppercase tracking-widest text-[10px] shadow-xl transition-all"
                >
                  Ing. Ederlin
                </button>
                <button 
                  onClick={() => contactar("527561179220")} 
                  className="btn-ui !bg-green-600 !text-white !w-full hover:!bg-green-700 font-black uppercase tracking-widest text-[10px] shadow-xl transition-all"
                >
                  Ing. Rogelio
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;