import type { Locale } from '../i18n/locales';
import {
  Bot,
  Boxes,
  Cable,
  Car,
  Compass,
  GraduationCap,
  HeartPulse,
  KeyRound,
  MessageSquareWarning,
  Printer,
  School,
  Store,
  Truck,
  type LucideIcon,
} from 'lucide-react';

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
  Icon: LucideIcon;
  /** Page publique qui montre le produit en service, dans chaque langue. */
  example?: Record<Locale, string>;
}

/** Ordre d'affichage. Les textes vivent dans les dictionnaires (`t.products.items[id]`). */
export const products: readonly Product[] = [
  { id: 'mpgSi', sector: 'education', Icon: GraduationCap },
  {
    id: 'assistant',
    sector: 'education',
    Icon: Bot,
    example: {
      ar: 'https://eetfp-mpg.mr/ar/actualites/assistant-numerique-information-eetfp-mpg',
      fr: 'https://eetfp-mpg.mr/fr/actualites/assistant-numerique-information-eetfp-mpg',
      en: 'https://eetfp-mpg.mr/en/actualites/assistant-numerique-information-eetfp-mpg',
    },
  },
  { id: 'fttp', sector: 'telecom', Icon: Cable },
  { id: 'kiraa', sector: 'commerce', Icon: KeyRound },
  { id: 'waslak', sector: 'transport', Icon: Truck },
  { id: 'privateSchools', sector: 'education', Icon: School },
  { id: 'healthcare', sector: 'health', Icon: HeartPulse },
  { id: 'shops', sector: 'commerce', Icon: Store },
  { id: 'stock', sector: 'commerce', Icon: Boxes },
  { id: 'stationery', sector: 'commerce', Icon: Printer },
  { id: 'saaiqi', sector: 'transport', Icon: Car },
  { id: 'masar', sector: 'services', Icon: Compass },
  { id: 'reclamici', sector: 'services', Icon: MessageSquareWarning },
];

export const sectors: readonly SectorId[] = ['education', 'telecom', 'transport', 'commerce', 'health', 'services'];
