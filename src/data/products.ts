export type FrameOption = 'framed' | 'unframed';
export type FrameFinish = 'noir-mat' | 'chene-naturel' | 'laiton-brosse';
export type SizeOption = '120x80' | '150x100';

export interface ArtworkProduct {
  id: string;
  title: string;
  subtitle: string;
  collection: string;
  dimensions: string;
  widthCm: number;
  heightCm: number;
  priceFramed: number;
  priceUnframed: number;
  compareAtFramed: number;
  imageInterior: string;
  imageCanvas?: string;
  imageCadreLive?: string;
  description: string;
  highlights: string[];
}

export interface UpsellOffer {
  id: string;
  title: string;
  subtitle: string;
  dimensions: string;
  originalPrice: number;
  upsellPrice: number;
  discountLabel: string;
  image: string;
}

export const HERO_ARTWORK: ArtworkProduct = {
  id: 'leopard-royal',
  title: 'Tableau Léopard Royal',
  subtitle: 'Édition Atelier · Velours Bleu Nuit',
  collection: 'Collection Prestige',
  dimensions: '120 × 80 cm',
  widthCm: 80,
  heightCm: 120,
  priceFramed: 1450,
  priceUnframed: 1150,
  compareAtFramed: 1950,
  imageInterior: '/assets/aistudio/Le_opard_royal_sur_velours_bleu_99b4fbfc.png',
  imageCanvas: '/assets/products/leopard-royal-canvas.jpg',
  description:
    'Apportez une présence architecturale et raffinée à votre intérieur avec cette œuvre représentant un léopard majestueux posé sur un velours bleu nuit profond. Imprimée sur toile coton 380 g/m² avec encres pigmentaires haute durabilité.',
  highlights: [
    'Toile coton artistique 380 g/m² tendue sur châssis bois massif séché au four',
    'Encres pigmentaires 12 couleurs résistantes aux UV sans reflets parasites',
    'Caisse américaine assemblée à la main disponible en Noir Mat, Chêne ou Laiton',
    'Prêt à poser dès réception avec système d’accroche discret inclus',
  ],
};

export const COMPANION_PRODUCTS: ArtworkProduct[] = [
  {
    id: 'leopard-velours-carmin',
    title: 'Léopard Royal & Velours Carmin',
    subtitle: 'Édition Atelier · Cadre Chêne Naturel',
    collection: 'Collection Prestige',
    dimensions: '120 × 80 cm',
    widthCm: 80,
    heightCm: 120,
    priceFramed: 1350,
    priceUnframed: 990,
    compareAtFramed: 1650,
    imageInterior: '/assets/aistudio/image_8d852a86.png',
    imageCanvas: '/assets/products/leopard-carmin-canvas.jpg',
    imageCadreLive: '/assets/aistudio/image_2e0fef0a.png',
    description:
      'Variation chaleureuse sur velours rouge carmin profond, mise en valeur par un cadre en chêne naturel pour sublimer un salon lumineux.',
    highlights: [
      'Contraste chaleureux sur toile coton épaisse 380 g/m²',
      'Cadre en bois naturel certifié ou châssis toile tendue',
      'Livraison sécurisée sous emballage renforcé',
    ],
  },
];

export const POST_PURCHASE_UPSELLS: UpsellOffer[] = [
  {
    id: 'post-leopard-carmin',
    title: 'Léopard Royal & Velours Carmin',
    subtitle: '120 × 80 cm · Diptyque parfait avec votre commande, sans frais de port supplémentaires',
    dimensions: '120 × 80 cm',
    originalPrice: 1350,
    upsellPrice: 990,
    discountLabel: '-27% Client Privilège',
    image: '/assets/aistudio/image_8d852a86.png',
  },
];

export const FRAME_FINISHES: {
  id: FrameFinish;
  label: string;
  swatchClass: string;
  borderColor: string;
}[] = [
  {
    id: 'noir-mat',
    label: 'Noir Mat',
    swatchClass: 'bg-[#181818]',
    borderColor: '#181818',
  },
  {
    id: 'chene-naturel',
    label: 'Chêne Naturel',
    swatchClass: 'bg-[#9C7A54]',
    borderColor: '#9C7A54',
  },
  {
    id: 'laiton-brosse',
    label: 'Laiton Brossé',
    swatchClass: 'bg-[#B0915B]',
    borderColor: '#B0915B',
  },
];

export const MOROCCAN_CITIES = [
  'Casablanca',
  'Rabat',
  'Marrakech',
  'Tanger',
  'Agadir',
  'Fès',
  'Meknès',
  'Kénitra',
  'Oujda',
  'Tétouan',
  'Mohammedia',
  'El Jadida',
];

export function formatDH(amount: number): string {
  return `${amount.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} DH`;
}
