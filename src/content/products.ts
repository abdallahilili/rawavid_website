export type SectorId = 'education' | 'telecom' | 'transport' | 'commerce' | 'health' | 'services';

export type ProductId =
  | 'mpgSi'
  | 'assistant'
  | 'kiraa'
  | 'fttp'
  | 'waslak'
  | 'stationery'
  | 'stock'
  | 'privateSchools'
  | 'healthcare'
  | 'masar'
  | 'saaiqi'
  | 'reclamici'
  | 'shops';

export interface Product {
  id: ProductId;
  sector: SectorId;
  /** Capture de l'application, dans public/products/ (les noms de personnes y sont masqués). */
  image?: { src: string; width: number; height: number };
}

/** Ordre d'affichage. Les textes vivent dans les dictionnaires (`t.products.items[id]`). */
const catalogue: readonly Product[] = [
  { id: 'mpgSi', sector: 'education', image: { src: '/products/mpgSi.webp', width: 840, height: 503 } },
  {
    id: 'assistant',
    sector: 'education',
    image: { src: '/products/assistant.webp', width: 840, height: 503 },
  },
  { id: 'fttp', sector: 'telecom', image: { src: '/products/fttp.webp', width: 840, height: 811 } },
  { id: 'kiraa', sector: 'commerce', image: { src: '/products/kiraa.webp', width: 840, height: 811 } },
  { id: 'waslak', sector: 'transport', image: { src: '/products/waslak.webp', width: 840, height: 813 } },
  { id: 'privateSchools', sector: 'education', image: { src: '/products/privateSchools.webp', width: 840, height: 597 } },
  { id: 'shops', sector: 'commerce', image: { src: '/products/shops.webp', width: 840, height: 813 } },
  { id: 'saaiqi', sector: 'transport', image: { src: '/products/saaiqi.webp', width: 840, height: 813 } },
  { id: 'reclamici', sector: 'services', image: { src: '/products/reclamici.webp', width: 840, height: 811 } },
  { id: 'healthcare', sector: 'health' },
  { id: 'stock', sector: 'commerce' },
  { id: 'stationery', sector: 'commerce' },
  { id: 'masar', sector: 'services' },
];

/** Seuls les produits qui ont une capture sont affichés (demande du client) : ajouter `image` suffit pour les montrer. */
export const products: readonly Product[] = catalogue.filter((p) => p.image);

const allSectors: readonly SectorId[] = ['education', 'telecom', 'transport', 'commerce', 'health', 'services'];

/** Sans les secteurs qui n'ont aucun produit affiché. */
export const sectors: readonly SectorId[] = allSectors.filter((s) => products.some((p) => p.sector === s));
