import React, { useMemo } from 'react';
import { Header } from './components/Header';
import { StatusBar } from './components/StatusBar';
import { OfferList } from './components/OfferList';
import { MOCK_OFFERS } from './constants';
import { Offer } from './types';

const App: React.FC = () => {
  // Logic to filter offers with >= 50% discount
  const filteredOffers = useMemo(() => {
    return MOCK_OFFERS.filter((offer: Offer) => {
      const discount = Math.round(((offer.precoOriginal - offer.precoAtual) / offer.precoOriginal) * 100);
      return discount >= 50;
    });
  }, []);

  return (
    <div className="min-h-screen pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Header />
        
        <main className="space-y-8">
          <StatusBar 
            sourceCount={452} 
            activeFilter="Descontos > 50%" 
          />
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-800">
                Ofertas Encontradas ({filteredOffers.length})
              </h2>
              <span className="text-sm text-slate-500">
                Atualizado automaticamente
              </span>
            </div>
            
            <OfferList offers={filteredOffers} />
          </div>
        </main>

        <footer className="mt-16 text-center text-slate-400 text-sm pb-8">
          <p>&copy; {new Date().getFullYear()} Radar de Ofertas Premium. Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;