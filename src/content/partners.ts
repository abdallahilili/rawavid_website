import type { Locale } from '../i18n/locales';

export interface Partner {
  id: string;
  /** Fichier dans /public/partners (recadré et réduit à partir de docs/.../logos_parts). */
  src: string;
  /** Hauteur d'affichage du logo en px : calibrée pour que chaque logo reste lisible. */
  height: number;
  name: Record<Locale, string>;
}

const same = (name: string): Record<Locale, string> => ({ ar: name, fr: name, en: name });

/** Les sept partenaires fournis par le client. Les noms arabes sont ceux écrits sur les logos eux-mêmes. */
export const partners: readonly Partner[] = [
  { id: 'eetfp-mpg', src: '/partners/eetfp-mpg.png', height: 88, name: same('EETFP-MPG') },
  {
    id: 'iscae',
    src: '/partners/iscae.png',
    height: 80,
    name: { ar: 'المعهد العالي للمحاسبة وإدارة المؤسسات', fr: 'ISCAE', en: 'ISCAE' },
  },
  {
    id: 'ami',
    src: '/partners/ami.png',
    height: 48,
    name: { ar: 'الوكالة الموريتانية للأنباء', fr: 'AMI', en: 'AMI' },
  },
  { id: 'giz', src: '/partners/giz.svg', height: 48, name: same('GIZ') },
  {
    id: 'ministere-mines',
    src: '/partners/ministere-mines.png',
    height: 96,
    name: {
      ar: 'وزارة المعادن والصناعة',
      fr: "Ministère des Mines et de l'Industrie",
      en: 'Ministry of Mines and Industry',
    },
  },
  { id: 'gss', src: '/partners/gss.png', height: 64, name: same('GSS') },
  {
    id: 'agence-tekwine',
    src: '/partners/agence-tekwine.png',
    height: 48,
    name: { ar: 'الوكالة الوطنية للتكوين التقني والمهني', fr: 'Agence Tekwine', en: 'Agence Tekwine' },
  },
];
