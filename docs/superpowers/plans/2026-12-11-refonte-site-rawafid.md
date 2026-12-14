# Refonte du site Rawafid — plan d'implémentation

> **Pour les agents :** exécution native (une seule session), tâche par tâche. Cases à cocher pour le suivi.

**Objectif :** remplacer le site par une version fidèle au guide d'identité, sans contenu inventé ni emoji, avec partenaires et produits du client.

**Architecture :** Vite + React + TS. Tokens du guide dans `src/styles/tokens.css`, CSS par composant en propriétés logiques, dictionnaires `ar` / `fr` / `en` (`ar` donne le type), contenu structuré dans `src/content/`.

**Spec :** `docs/superpowers/specs/2026-12-11-refonte-site-rawafid-design.md`

## Contraintes globales

- Couleurs uniquement via `var(--navy|--technical-blue|--desert-sand|--warm-ivory|--paper|--white|--ink-muted|--neutral-grey|--line)` ; aucun hex hors `tokens.css`.
- Aucun `gradient(`, aucune ombre (`shadow`) dans le CSS.
- Aucun emoji ; aucun motif `\d+\+`, `\d+ ?%`, `24/7`, `XX`, `hello@rawafid`.
- `desert-sand` n'est jamais une couleur de texte sur fond clair.
- Cairo 400/500/600/700 ; échelle typographique du guide.
- Les trois dictionnaires ont exactement les mêmes clés (vérifié par `tsc`).

## Review focus

- Page en arabe : aucun élément ne déborde ni ne se superpose en RTL (menu mobile, cartes, filtre produits).
- Largeur 360 px : bandeau partenaires, filtre produits et formulaire lisibles.
- `company.email` vide : aucune coordonnée factice, pas de formulaire cassé.
- Logos partenaires : aucune image de plus de 150 Ko, aucune marge transparente excessive.
- Texte sombre du logo des Mines : jamais sur fond navy.

---

### Tâche 1 : Garde-fous automatiques (rouge d'abord)

**Fichiers :** créer `scripts/check-content.mjs` ; modifier `package.json` (scripts `check:content`, `verify`).

- [x] Écrire `scripts/check-content.mjs` : parcourt `src/**/*.{ts,tsx,css}`, échoue (exit 1) avec `fichier:ligne` pour chaque violation des contraintes globales.
- [x] Lancer `npm run check:content` sur l'ancien code. Attendu : échec avec de nombreuses violations (emoji du portfolio, `100+`, `24/7`, `XX`, dégradés, ombres, hex).

### Tâche 2 : Fondations (tokens, base, i18n, assets)

**Fichiers :** créer `src/styles/tokens.css`, `src/styles/base.css`, `src/content/company.ts`, `src/i18n/{index.tsx,ar.ts,fr.ts,en.ts}`, `public/brand/*`, `public/partners/*`, `public/favicon.svg` ; modifier `index.html`, `src/main.tsx`, `postcss.config.js`, `package.json` ; supprimer `tailwind.config.js`, `src/index.css`.

**Interfaces — produit :**
- `useI18n(): { locale: 'ar'|'fr'|'en'; t: Dictionary; setLocale(l): void; isRTL: boolean }`
- `type Dictionary = typeof ar` (dans `ar.ts`, sans `as const`)
- `company: { legalName: Record<Locale,string>; city: Record<Locale,string>; email: string; phone: string; whatsapp: string }`

- [x] Copier les tokens du guide dans `tokens.css` ; `base.css` : reset, Cairo, échelle typographique, `.container`, `.btn`, `.btn--primary|--secondary|--on-navy`, focus visible, `prefers-reduced-motion`.
- [x] Traiter les logos partenaires (recadrage de la transparence, largeur max 480 px, PNG optimisé) vers `public/partners/`.
- [x] Copier `rawafid-mark.svg`, `rawafid-mark-reversed.svg` dans `public/brand/` et `rawafid-app-icon.svg` en `public/favicon.svg`.
- [x] i18n : `lang`, `dir` sur `<html>` ; persistance `localStorage` ; sélecteur à trois langues.
- [x] Retirer Tailwind (`npm uninstall tailwindcss`), `index.html` : `theme-color` `#172D49`, métadonnées dans les trois langues par défaut arabe.

### Tâche 3 : Contenu et composants de structure

**Fichiers :** créer `src/content/{partners,products}.ts`, `src/components/ui/{Logo,SectionHeader}.tsx`, `Navbar`, `Hero`, `Footer` (+ CSS).

**Interfaces — produit :**
- `partners: { id: string; src: string; width: number; height: number; names: Record<Locale,string> }[]` (7 entrées)
- `products: { id: ProductId; sector: SectorId; Icon: LucideIcon }[]` (12 entrées) ; textes dans `t.products.items[id]: { name: string; summary: string; modules?: string[] }`
- `<Logo variant="horizontal"|"mark" tone="light"|"reversed" />`

- [x] Logo horizontal du guide (symbole, séparateur sable, nom, « للخدمات الرقمية », RAWAFID DIGITAL SERVICES) en HTML/CSS ; variante inversée sur navy.
- [x] Navbar : ancres, sélecteur de langue, menu mobile accessible (`aria-expanded`).
- [x] Hero avec les anneaux animés du pied de l'entête (remplace le motif SVG du Cover, jugé peu esthétique).
- [x] Footer avec nom légal et année courante.

### Tâche 4 : Sections de contenu

**Fichiers :** créer `Partners`, `Products`, `Services`, `Process`, `Technologies`, `FAQ`, `Contact` (+ CSS) ; modifier `src/App.tsx` ; supprimer les anciens composants et hooks WebGL.

- [x] Partners : 7 tuiles, nom sous chaque logo.
- [x] Products : 12 cartes, filtre par secteur (`aria-pressed`), modules listés pour le Système d'information MPG et la maintenance FTTH.
- [x] Contact : si `company.email` est vide, pas de formulaire ; sinon soumission = `mailto:` avec sujet et corps encodés.
- [x] Supprimer `Stats`, `Testimonials`, `WhyUs`, `DotParticleCanvas`, `FluidCursorCanvas`, `useFluidCursor`, `ScrollToTop`, `public/img/`.

### Tâche 5 : Vérification

- [x] `npm run check:content` : exit 0 (vert).
- [x] `npm run lint` : exit 0. `npm run build` : exit 0.
- [x] Captures `dist` servi en local (Edge headless) en arabe 1440 px et 390 px, puis français 1440 px ; lecture des captures et correction des défauts.
- [x] Mettre à jour `README.md`.

---

## Écarts constatés à l'exécution

- Ajout de `src/lib/mailto.ts` et `scripts/mailto.test.mjs` (`npm test`) : le chemin `mailto:` du formulaire n'était exercé par aucun autre contrôle. Le test a révélé un défaut (retours à la ligne du message en LF au lieu de CRLF), corrigé.
- `Products` sépare les produits qui ont une liste de fonctions (grille à deux colonnes, en tête) des autres, pour éviter des cartes étirées.
- Le logo GSS d'origine avait une bordure grise de quelques pixels : coupée au traitement.
- Captures et interactions vérifiées avec Edge piloté par `puppeteer-core` (hors dépôt, dans un dossier temporaire) : 22 contrôles d'interaction, aucune erreur console, aucun débordement horizontal à 390 et 1440 px.
