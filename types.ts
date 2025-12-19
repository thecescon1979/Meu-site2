export type OfferType = 'Aéreo' | 'Cruzeiro';

export interface Offer {
  id: string;
  tipo: OfferType;
  origem: string;
  destino: string;
  companhia: string;
  precoOriginal: number;
  precoAtual: number;
  link: string;
  verificado: boolean;
  imagem?: string;
  lastChecked?: string;
}