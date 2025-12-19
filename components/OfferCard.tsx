import React from 'react';
import { ExternalLink, CheckCircle, Plane, Anchor, ArrowRight } from 'lucide-react';
import { Offer } from '../types';

interface OfferCardProps {
  offer: Offer;
}

export const OfferCard: React.FC<OfferCardProps> = ({ offer }) => {
  const discount = Math.round(((offer.precoOriginal - offer.precoAtual) / offer.precoOriginal) * 100);

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden flex flex-col h-full hover:-translate-y-1">
      {/* Image Header */}
      <div className="relative h-40 overflow-hidden bg-slate-200">
        {offer.imagem ? (
          <img 
            src={offer.imagem} 
            alt={offer.destino} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
             <span className="text-sm">Sem imagem</span>
          </div>
        )}
        
        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm backdrop-blur-md ${
            offer.tipo === 'Cruzeiro' ? 'bg-cyan-500/90' : 'bg-blue-600/90'
          }`}>
            {offer.tipo === 'Cruzeiro' ? <Anchor size={12} /> : <Plane size={12} />}
            {offer.tipo.toUpperCase()}
          </span>
        </div>
        
        <div className="absolute bottom-3 right-3">
             <div className="bg-white/95 backdrop-blur-sm text-rose-600 px-3 py-1 rounded-lg text-sm font-bold shadow-sm border border-rose-100 flex items-center gap-1">
              🔥 -{discount}%
            </div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        {/* Route Info */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">
            <span>{offer.origem.split('(')[0].trim()}</span>
            <ArrowRight size={12} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 leading-tight">
            {offer.destino}
          </h3>
          <p className="text-slate-500 text-sm mt-1">{offer.companhia}</p>
        </div>

        {/* Pricing */}
        <div className="mt-auto pt-4 border-t border-slate-50">
          <div className="flex items-end justify-between mb-4">
            <div className="flex flex-col">
              <span className="text-slate-400 text-sm line-through decoration-slate-300">
                {formatCurrency(offer.precoOriginal)}
              </span>
              <span className="text-emerald-600 text-2xl font-bold tracking-tight">
                {formatCurrency(offer.precoAtual)}
              </span>
            </div>
            
            <div className="text-right">
                <div className="flex items-center justify-end gap-1 text-xs text-slate-400">
                    <CheckCircle size={10} className="text-emerald-500" />
                    <span>Verificado</span>
                </div>
                <div className="text-[10px] text-slate-400">
                    há {offer.lastChecked || '2 min'}
                </div>
            </div>
          </div>

          <a 
            href={offer.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200"
          >
            Ver Oferta
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};