import type { Locale } from '../i18n/locales';

/**
 * Informations publiques de l'entreprise.
 *
 * Source : l'en-tête officiel de la société (docs/روافد — دليل الهوية/assets/Logos/Rawafid-entete (2).pdf) ;
 * email, téléphone et WhatsApp fournis par le client le 2026-12-14 (ils remplacent ceux de l'en-tête).
 * Rien n'est inventé ici : un champ non fourni par le client reste vide.
 * - `email` vide : le formulaire de contact n'est pas affiché.
 * - `phones` vide, `whatsapp` vide : le lien correspondant n'est pas affiché.
 * Format : numéros internationaux avec l'indicatif du pays (affichés tels quels, les liens ne gardent que les chiffres).
 */
export const company: {
  legalName: Record<Locale, string>;
  address: Record<Locale, string>;
  /** Lieu ouvert par le lien « Google Maps » du pied de page : coordonnées « latitude,longitude » ou requête de recherche. */
  mapQuery: string;
  email: string;
  phones: readonly string[];
  whatsapp: string;
  /** Numéro d'identification fiscale, affiché en bas de page. */
  nif: string;
  /** Pages sociales : tant qu'une adresse est vide, son icône s'affiche sans lien. */
  social: { facebook: string; linkedin: string; github: string };
} = {
  // Nom demandé par le client le 2026-12-14 (« الرقمية ») ; le guide et l'en-tête PDF écrivent encore « العامة ».
  legalName: {
    ar: 'شركة روافد للخدمات الرقمية — ش.ذ.م.م',
    fr: 'Rawafid Digital Services — SARL',
    en: 'Rawafid Digital Services — SARL',
  },
  // L'en-tête ne donne l'adresse qu'en caractères latins ; « ILO-G » est reproduit tel quel dans les trois langues.
  address: {
    ar: 'نواكشوط - تفرغ زينة ILO-G',
    fr: 'Nouakchott - Tevragh Zeina ILO-G',
    en: 'Nouakchott - Tevragh Zeina ILO-G',
  },
  // Repère exact fourni par le client (corrigé le 2026-12-12 : 18.083008, -15.975965).
  mapQuery: '18.083008399570918,-15.975964810703415',
  email: 'contact@rawafid-mr.com',
  phones: ['+222 22 59 24 24'],
  whatsapp: '+222 22 59 24 24',
  // Repris de l'en-tête officiel ; affiché à la demande du client (maquette du pied de page, 2026-12-14).
  nif: '01564798',
  social: { facebook: '', linkedin: '', github: '' },
};
