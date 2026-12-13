import type { Locale } from '../i18n/locales';
import { partners } from './partners';

// Texte et repères de la section « Qui sommes-nous ».
// Fournis par le client le 2026-12-12 (maquette « من نحن ») : c'est le seul fichier de contenu où
// scripts/check-content.mjs tolère des chiffres (2024, 100 %). Les retirer ici suffit à les supprimer du site.

export type AboutStatId = 'founded' | 'partners' | 'languages' | 'team';

export interface AboutText {
  eyebrow: string;
  title: string;
  body: string;
  labels: Record<AboutStatId, string>;
  /** Valeurs propres à la langue, à la place de celles de `aboutStats`. */
  values?: Partial<Record<AboutStatId, string>>;
}

export const aboutText: Record<Locale, AboutText> = {
  ar: {
    eyebrow: 'الشركة',
    title: 'من نحن',
    body: 'روافد شركة موريتانية للخدمات الرقمية. نساعد المؤسسات العمومية والشركات على الانتقال من الورق إلى الرقمي: نصمّم أدواتها، ونركّب بنيتها التحتية، ونكوّن فرقها. كما نقدم تكوينًا في إدارة المشاريع (MS Project و Notion) وتحليل البيانات (Power BI) والسكرتارية باستعمال أدوات الذكاء الاصطناعي لتحسين الإنتاجية.',
    labels: {
      founded: 'التأسيس في نواكشوط',
      partners: 'مؤسسات شريكة',
      languages: 'أدوات بالعربية والفرنسية',
      team: 'فريق موريتاني',
    },
    values: { languages: 'لغتان' },
  },
  fr: {
    eyebrow: 'La société',
    title: 'Qui sommes-nous',
    body: 'Rawafid Digital Services aide les institutions et les entreprises à passer du papier au numérique : nous concevons leurs outils, installons leur infrastructure et formons leurs équipes. Nous proposons aussi des formations en gestion de projet (MS Project, Notion), en analyse de données (Power BI) et en secrétariat avec les outils d’IA, pour améliorer la productivité.',
    labels: {
      founded: 'Création à Nouakchott',
      partners: 'Institutions partenaires',
      languages: 'Des outils bilingues',
      team: 'Équipe mauritanienne',
    },
  },
  // Traduction du builder à partir du texte arabe/français du client.
  en: {
    eyebrow: 'Company',
    title: 'Who we are',
    body: 'Rawafid Digital Services helps institutions and companies move from paper to digital: we design their tools, set up their infrastructure and train their teams. We also offer training in project management (MS Project, Notion), data analysis (Power BI) and secretarial work with AI tools, to improve productivity.',
    labels: {
      founded: 'Founded in Nouakchott',
      partners: 'Partner institutions',
      languages: 'Bilingual tools',
      team: 'Mauritanian team',
    },
  },
};

/** Ordre d'affichage des repères. Le nombre de partenaires suit la liste des logos affichés plus bas. */
export const aboutStats: readonly { id: AboutStatId; value: string }[] = [
  { id: 'founded', value: '2024' },
  { id: 'partners', value: String(partners.length) },
  { id: 'languages', value: 'AR · FR' },
  { id: 'team', value: '100 %' },
];
