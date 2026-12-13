// Garde-fous de contenu et d'identité visuelle pour le site Rawafid.
// Échoue (exit 1) si le code source viole une règle du client ou du guide d'identité.
// Usage : node scripts/check-content.mjs  (ou npm run check:content)

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const srcDir = join(root, 'src');

/** Liste récursive des fichiers sous `dir` dont l'extension est dans `exts`. */
function walk(dir, exts) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full, exts));
    else if (exts.some((e) => name.endsWith(e))) out.push(full);
  }
  return out;
}

const posix = (p) => relative(root, p).split(sep).join('/');

// Règles appliquées à tout `src/` (ts, tsx, css).
const everywhere = [
  {
    id: 'emoji',
    why: "Pas d'emoji : utiliser des icônes lucide-react ou des pictogrammes SVG.",
    // © ® ™ sont classés « pictographic » par Unicode mais sont du texte légitime.
    test: (line) => /\p{Extended_Pictographic}/u.test(line.replace(/[©®™]/g, '')),
  },
  {
    id: 'placeholder',
    why: 'Coordonnées ou texte factices.',
    test: (line) => /\+222\s?X|hello@rawafid|lorem ipsum|\bTODO\b/i.test(line),
  },
  {
    id: 'gradient',
    why: 'Le guide impose un rendu plat : aucun dégradé.',
    test: (line) => /gradient\s*\(/i.test(line),
  },
  {
    id: 'shadow',
    why: 'Le guide impose un rendu plat : aucune ombre.',
    test: (line) => /shadow/i.test(line),
  },
];

// Couleurs : uniquement via var(--token) ; les hex ne sont permis que dans tokens.css.
const hexColor = {
  id: 'hex-color',
  why: 'Utiliser var(--token) ; les valeurs hex vivent seulement dans src/styles/tokens.css.',
  test: (line) => /(^|[^\w&])#[0-9a-fA-F]{3,8}\b(?!-)/.test(line) && !/^\s*(\/\/|\/\*|\*)/.test(line),
};

// Règles appliquées au contenu éditorial (dictionnaires et fichiers de contenu).
const editorial = [
  {
    id: 'invented-stat',
    why: 'Pas de chiffres non vérifiables (100+, 10,000+, 60 %, 24/7...).',
    test: (line) =>
      /\d[\d.,٫٬]*\s?\+/.test(line) ||
      /\+\s?(?!222\s)[\d٠-٩]/.test(line) || // +222 : indicatif de la Mauritanie (numéros de téléphone)
      /[\d٠-٩]\s?%/.test(line) ||
      /24\s?\/\s?7/.test(line) ||
      /©\s?\d{4}/.test(line),
  },
  {
    id: 'testimonial',
    why: 'Pas de témoignages : aucune citation de client réelle n’a été fournie.',
    test: (line) => /testimonial|témoignage|شهادات|آراء العملاء/i.test(line),
  },
];

const violations = [];

for (const file of walk(srcDir, ['.ts', '.tsx', '.css'])) {
  const rel = posix(file);
  const isTokens = rel === 'src/styles/tokens.css';
  const isEditorial = /^src\/(i18n|content)\//.test(rel);
  // Seule exception : les repères de « Qui sommes-nous » (2024, 100 %) fournis par le client le 2026-12-12.
  const clientFacts = rel === 'src/content/about.ts';
  const editorialRules = editorial.filter((r) => !(clientFacts && r.id === 'invented-stat'));
  const rules = [...everywhere, ...(isTokens ? [] : [hexColor]), ...(isEditorial ? editorialRules : [])];

  readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .forEach((line, i) => {
      for (const rule of rules) {
        if (rule.test(line)) {
          violations.push({ rel, line: i + 1, rule, text: line.trim().slice(0, 90) });
        }
      }
    });
}

if (violations.length === 0) {
  console.log('check:content OK — aucune violation.');
  process.exit(0);
}

const byRule = new Map();
for (const v of violations) byRule.set(v.rule.id, (byRule.get(v.rule.id) ?? 0) + 1);

for (const v of violations.slice(0, 60)) {
  console.error(`${v.rel}:${v.line}  [${v.rule.id}]  ${v.text}`);
}
if (violations.length > 60) console.error(`... et ${violations.length - 60} autres.`);
console.error('');
for (const [id, n] of byRule) {
  const why = violations.find((v) => v.rule.id === id).rule.why;
  console.error(`${id}: ${n} — ${why}`);
}
console.error(`\ncheck:content ÉCHEC — ${violations.length} violation(s).`);
process.exit(1);
