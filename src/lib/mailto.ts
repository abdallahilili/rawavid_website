export interface ContactFields {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/**
 * Construit un lien `mailto:` à partir du formulaire de contact (le site n'a pas de serveur).
 * Sujet et corps sont encodés en UTF-8 ; les retours à la ligne sont en CRLF (RFC 6068).
 * Les champs vides (téléphone facultatif) n'ajoutent aucune ligne.
 */
export function buildMailto(to: string, subject: string, fields: ContactFields): string {
  const identity = [fields.name, fields.email, fields.phone].map((v) => v.trim()).filter(Boolean);
  // Un <textarea> fournit des LF : on les normalise en CRLF comme le reste du corps.
  const message = fields.message.trim().replace(/\r?\n/g, '\r\n');
  const body = [message, '', ...identity].join('\r\n');
  return `mailto:${to.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
