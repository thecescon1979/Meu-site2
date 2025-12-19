import React from 'react';
import { Plane, Anchor } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="pt-10 pb-8 text-center">
      <div className="flex items-center justify-center gap-3 mb-2">
        <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg">
          <Plane size={24} />
        </div>
        <div className="bg-teal-500 p-2 rounded-lg text-white shadow-lg">
          <Anchor size={24} />
        </div>
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
        Radar de Ofertas <span className="text-blue-600">Premium</span>
      </h1>
      <p className="text-lg text-slate-500 max-w-2xl mx-auto">
        Monitorando companhias aéreas e cruzeiros em tempo real para encontrar as melhores oportunidades de viagem.
      </p>
    </header>
  );
};