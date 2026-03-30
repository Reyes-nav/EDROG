import React from 'react';
import { ShoppingCart, Layout, Bot, BarChart3, Settings, ChevronRight } from 'lucide-react';

const services = [
  {
    title: "Puntos de Venta (POS)",
    desc: "Sistemas robustos para cobrar, emitir tickets y controlar tus ingresos diarios. Olvídate de las cuentas a mano.",
    icon: <ShoppingCart size={28} />,
    color: "blue"
  },
  {
    title: "Control de Inventarios",
    desc: "Gestiona tu stock en tiempo real desde la nube. Ten el control total de tus entradas y salidas de mercancía.",
    icon: <BarChart3 size={28} />,
    color: "indigo"
  },
  {
    title: "Páginas Web / Landings",
    desc: "Diseño de alto impacto optimizado para Google. Presencia digital profesional para atraer clientes 24/7.",
    icon: <Layout size={28} />,
    color: "blue"
  },
  {
    title: "Chatbots Inteligentes",
    desc: "Automatiza tu atención al cliente en WhatsApp. Respuestas rápidas y captación de leads en piloto automático.",
    icon: <Bot size={28} />,
    color: "green"
  },
  {
    title: "Sistemas al Gusto",
    desc: "Desarrollo desde cero. Si tu empresa tiene una necesidad única o compleja, nosotros creamos la ingeniería.",
    icon: <Settings size={28} />,
    color: "blue"
  }
];

const Services = () => {
  return (
    <section id="servicios" className="py-24 bg-white relative overflow-hidden">
      {/* Decoración de fondo sutil */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-4xl md:text-5xl text-blue-950 uppercase tracking-tighter leading-none">
              Soluciones de <br />
              <span className="text-blue-600 underline decoration-blue-100 italic">Ingeniería Real</span>
            </h2>
            <p className="text-gray-500 text-lg font-light max-w-lg leading-relaxed">
              No instalamos programas genéricos. Construimos herramientas tecnológicas que escalan negocios en Guerrero.
            </p>
          </div>
          <div className="hidden md:block">
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div 
              key={i} 
              className="group relative p-10 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-blue-100/50 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              {/* Efecto de luz al hacer hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="mb-8 relative">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 
                  ${s.color === 'green' ? 'bg-green-50 text-green-600 group-hover:bg-green-600' : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600'} 
                  group-hover:text-white group-hover:rotate-6 group-hover:scale-110 shadow-sm`}>
                  {s.icon}
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 text-gray-900 font-[Outfit] tracking-tight group-hover:text-blue-700 transition-colors">
                {s.title}
              </h3>
              
              <p className="text-gray-500 leading-relaxed text-sm mb-8 text-justify font-light group-hover:text-gray-700 transition-colors">
                {s.desc}
              </p>

              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-600 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                Saber más <ChevronRight size={12} />
              </div>
            </div>
          ))}

          {/* Tarjeta de Cierre / CTA */}
          <div className="p-10 bg-blue-900 rounded-[2.5rem] flex flex-col justify-center items-center text-center text-white space-y-6 shadow-xl shadow-blue-900/20">
            <h3 className="text-xl font-bold font-[Outfit]">¿Tienes un proyecto especial?</h3>
            <p className="text-blue-200 text-xs font-light px-4">
              Si tu idea no está en la lista, nosotros la diseñamos desde cero.
            </p>
            <a href="#contacto" className="px-6 py-3 bg-white text-blue-900 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-50 transition-colors">
              Cuéntanos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;