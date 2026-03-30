import React from 'react';
import { Terminal, ShieldCheck, Rocket } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="pt-32 pb-24 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="text-left space-y-8">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest">
            <Rocket size={14} /> Pasion por lo que hacemos.
          </div>
          <h1 className="text-5xl lg:text-7xl text-blue-950 leading-[1.1]">
            Desarrollo de <br/><span className="text-blue-600 underline decoration-blue-200">Software</span> al gusto.
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-lg text-justify">
            Somos dos ingenieros dedicados a digitalizar negocios. Creamos herramientas reales que aumentan tus ventas y organizan tu operación en la nube.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contacto" className="btn-ui bg-blue-600 text-white hover:bg-blue-700">Comenzar mi proyecto</a>
            <div className="flex items-center gap-2 text-gray-500 font-medium px-4">
               <ShieldCheck size={20} className="text-green-500" /> Garantía de Funcionamiento
            </div>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-blue-950 p-8 rounded-3xl shadow-2xl border border-white/10 font-mono text-sm">
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <code className="text-blue-300 space-y-1 block">
              <p className="text-gray-500">// Configuración EDROG v1.0</p>
              <p><span className="text-pink-400">const</span> developers = [<span className="text-yellow-200">"Ederlin"</span>, <span className="text-yellow-200">"Rogelio"</span>];</p>
              <p><span className="text-pink-400">const</span> location = <span className="text-yellow-200">"Guerrero, MX"</span>;</p>
              <br/>
              <p><span className="text-pink-400">function</span> <span className="text-green-400">optimizarNegocio</span>(cliente) {'{'}</p>
              <p className="ml-4">desarrolloPersonalizado();</p>
              <p className="ml-4 text-blue-100">entregaEnNube();</p>
              <p className="ml-4 text-green-300 font-bold">return "Ventas +100%";</p>
              <p>{'}'}</p>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;