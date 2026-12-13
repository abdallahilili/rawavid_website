import type { Locale } from '../i18n/locales';

/**
 * Informations publiques de l'entreprise.
 *
 * Source : l'en-tête officiel de la société (docs/روافد — دليل الهوية/assets/Logos/Rawafid-entete (2).pdf).
 * Rien n'est inventé ici : un champ non fourni par le client reste vide.
 * - `email` vide : le formulaire de contact n'est pas affiché.
 * - `phones` vide, `whatsapp` vide : le lien correspondant n'est pas affiché.
 * Format : numéros internationaux avec l'indicatif du pays ; whatsapp en chiffres seuls.
 */
export const company: {
  legalName: string;
  address: Record<Locale, string>;
  /** Point affiché par le widget de localisation du pied de page : coordonnées « latitude,longitude » ou requête de recherche Google Maps. */
  mapQuery: string;
  email: string;
  phones: readonly string[];
  whatsapp: string;
} = {
  // Nom légal tel que le guide l'impose (sceau, pied de page, documents officiels).
  legalName: 'شركة روافد للخدمات العامة — ش.ذ.م.م',
  // L'en-tête ne donne l'adresse qu'en caractères latins ; « ILO-G » est reproduit tel quel dans les trois langues.
  address: {
    ar: 'نواكشوط - تفرغ زينة ILO-G',
    fr: 'Nouakchott - Tevragh Zeina ILO-G',
    en: 'Nouakchott - Tevragh Zeina ILO-G',
  },
  // Repère exact fourni par le client (corrigé le 2026-12-12 : 18.083008, -15.975965).
  mapQuery: '18.083008399570918,-15.975964810703415',
  email: 'contact@rawafid.mr',
  // L'en-tête écrit « +222 46 63 59 96 · 31 17 70 08 » : l'indicatif +222 s'applique aux deux numéros.
  phones: ['+222 46 63 59 96', '+222 31 17 70 08'],
  whatsapp: '',
};
