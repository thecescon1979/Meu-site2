import { Offer } from './types';

export const MOCK_OFFERS: Offer[] = [
  {
    id: '1',
    tipo: 'Aéreo',
    origem: 'São Paulo (GRU)',
    destino: 'Roma (FCO)',
    companhia: 'ITA Airways',
    precoOriginal: 5200.00,
    precoAtual: 2340.00,
    link: '#',
    verificado: true,
    imagem: 'https://picsum.photos/id/1040/800/400', // Castle/Architecture
    lastChecked: '2 min'
  },
  {
    id: '2',
    tipo: 'Cruzeiro',
    origem: 'Santos',
    destino: 'Búzios (4 Noites)',
    companhia: 'MSC Cruzeiros',
    precoOriginal: 3500.00,
    precoAtual: 1575.00,
    link: '#',
    verificado: true,
    imagem: 'https://picsum.photos/id/1015/800/400', // Water/Landscape
    lastChecked: '5 min'
  },
  {
    id: '3',
    tipo: 'Aéreo',
    origem: 'Rio de Janeiro (GIG)',
    destino: 'Miami (MIA)',
    companhia: 'American Airlines',
    precoOriginal: 4800.00,
    precoAtual: 1920.00,
    link: '#',
    verificado: true,
    imagem: 'https://picsum.photos/id/1039/800/400', // City/Architecture
    lastChecked: '12 min'
  },
  {
    id: '4',
    tipo: 'Cruzeiro',
    origem: 'Fort Lauderdale',
    destino: 'Bahamas (3 Noites)',
    companhia: 'Royal Caribbean',
    precoOriginal: 2800.00,
    precoAtual: 1120.00,
    link: '#',
    verificado: true,
    imagem: 'https://picsum.photos/id/1050/800/400', // Nature/Beach
    lastChecked: '1 min'
  },
  {
    id: '5',
    tipo: 'Aéreo',
    origem: 'São Paulo (GRU)',
    destino: 'Santiago (SCL)',
    companhia: 'Latam',
    precoOriginal: 1500.00,
    precoAtual: 1100.00, // < 50%, should be filtered out by App logic
    link: '#',
    verificado: true,
    imagem: 'https://picsum.photos/id/1036/800/400',
    lastChecked: '15 min'
  }
];