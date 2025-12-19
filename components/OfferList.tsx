import React from 'react';
import { OfferCard } from './OfferCard';
import { Offer } from '../types';

interface OfferListProps {
  offers: Offer[];
}

export const OfferList: React.FC<OfferListProps> = ({ offers }) => {
  if (offers.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
        <p className="text-slate-500 text-lg">Nenhuma oferta com mais de 50% de desconto encontrada no momento.</p>
        <p className="text-slate-400 text-sm mt-2">Tente novamente mais tarde.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {offers.map((offer) => (
        <OfferCard key={offer.id} offer={offer} />
      ))}
    </div>
  );
};