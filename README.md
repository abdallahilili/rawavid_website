# روافد — Rawafid Digital Services

Site vitrine de Rawafid (arabe par défaut, français, anglais). Il applique le guide d'identité visuelle v1.0 (`docs/روافد — دليل الهوية/`).

## Stack

- Vite 5, React 18, TypeScript
- CSS par composant, tokens du guide dans `src/styles/tokens.css`, propriétés logiques (même CSS en RTL et en LTR)
- i18n maison sans dépendance : `src/i18n/` (`ar.ts` définit le type, `fr.ts` et `en.ts` doivent avoir les mêmes clés, sinon `tsc` échoue)

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement (http://localhost:5173) |
| `npm run build` | `tsc`, build de production dans `dist/`, puis une page HTML par langue, la page 404 et le sitemap |
| `npm run check:seo` | Contrôle le contenu de `dist/` (à lancer après `build`) |
| `npm run check:content` | Règles du client et du guide (voir ci-dessous) |
| `npm test` | Tests de `src/lib/mailto.ts` |
| `npm run lint` | ESLint |
| `npm run verify` | Tout ce qui précède, dans l'ordre |

## Adresses et référencement

| Adresse | Langue |
|---|---|
| `/` | arabe (et `x-default`) |
| `/fr/` | français |
| `/en/` | anglais |

L'hôte de référence est `https://www.rawafid-mr.com` (`src/seo/site.ts`) ; `rawafid-mr.com` y redirige. S'il change, mettre à jour aussi `public/robots.txt` et `scripts/seo.test.mjs`.

- Les pages sont pré-générées à la compilation (`src/entry-server.tsx`, `scripts/prerender.mjs`), puis reprises par React dans le navigateur. Tout code exécuté pendant le rendu doit donc fonctionner sans `window`.
- Canonical, hreflang, Open Graph, Twitter Card et données structurées : `src/seo/head.ts`. Titres et descriptions : clé `meta` des trois dictionnaires.
- Le titre et la description ne décrivent que des informations présentes sur le site.
- Image de partage : `public/og-image.png` (1200 × 630). Elle reprend le nom de la société : la refaire s'il change.

## Règles vérifiées automatiquement

`npm run check:content` échoue si le code de `src/` contient :

- un emoji (utiliser des icônes `lucide-react`) ;
- un chiffre non vérifiable (`100+`, `10,000+`, `60 %`, `24/7`), un témoignage, un texte ou une coordonnée factice ;
- un dégradé ou une ombre (le guide impose un rendu plat) ;
- une couleur hexadécimale hors de `src/styles/tokens.css` (toujours `var(--token)`).

## Où modifier quoi

| Je veux changer | Fichier |
|---|---|
| Email, téléphones, WhatsApp, nom légal, adresse, carte du pied de page | `src/content/company.ts` |
| Les produits (ordre, secteur, icône) | `src/content/products.ts` |
| Les textes du parcours (étapes, message final, bouton) | `src/i18n/ar.ts`, `fr.ts`, `en.ts`, clé `journey` |
| Les images du parcours (les cinq petites et la scène d'arrivée) | `src/components/journey/sprites.tsx` |
| La ligne du bas (distance, étapes, durée du message) | `src/hooks/useJourneyDock.ts`, `src/components/journey/Journey.css` |
| La section « Qui sommes-nous » (texte, repères chiffrés) | `src/content/about.ts` |
| Les textes (arabe, français, anglais) | `src/i18n/ar.ts`, `fr.ts`, `en.ts` |
| Les balises de référencement et les données structurées | `src/seo/head.ts` |
| Les partenaires et leurs logos | `src/content/partners.ts`, `public/partners/` |
| Les technologies | `src/content/technologies.ts` |

### Parcours « vers la transformation numérique » (ligne en bas de l'écran)

Une ligne fixée en bas de l'écran avance avec le défilement, du haut de la page jusqu'à l'arrivée, juste avant Contact. Une petite image posée sur sa pointe se transforme en route : tablette de pierre gravée, papiers, imprimante, scanner (le document devient des données), nuage connecté. Le titre de l'étape l'accompagne ; son court message reste quelques secondes (écrans d'au moins 768 px). Un clic sur l'image ou sur son texte ouvre le message et le garde ouvert, sur tous les écrans ; un nouveau clic, un clic ailleurs ou Échap le referme.

- **Arrivée** (`JourneyEnd.tsx`, section `#journey-end`) : le nuage relié aux équipements, le logo, le message et le bouton vers Contact. En y arrivant, le petit nuage quitte la ligne, s'envole en grandissant et ses trois nœuds deviennent l'ordinateur, le serveur et le téléphone (`cloudArrival.ts`) ; la ligne s'efface. En remontant, le nuage revient sur la ligne.
- **Répartition** : chaque étape occupe un cinquième de la distance. Les positions sont recalculées quand la page change de hauteur (« voir plus », FAQ, images).
- **Images** : SVG isométrique, trois faces par volume, teintées avec les tokens du guide. Pas de WebGL ni de dépendance ajoutée, pas de dégradé ni d'ombre portée.
- **« Réduire les animations »** : pas de ligne, le filet d'origine du Hero reste en place et l'arrivée s'affiche sans mouvement. La liste des étapes y est lue par les lecteurs d'écran.
- La classe `has-journey-dock` sur `<html>` indique que la ligne est affichée ; les sections épinglées s'en servent pour lui laisser la place en bas (voir `Services.css`).

### Coordonnées de contact

`address` vient de l'en-tête officiel de la société (`docs/روافد — دليل الهوية/assets/Logos/Rawafid-entete (2).pdf`) ; `email`, `phones` et `whatsapp` ont été fournis par le client. Un champ vide n'est pas affiché.
Dès que `email` est rempli, le formulaire apparaît. Il n'y a pas de serveur : l'envoi ouvre l'application de messagerie du visiteur avec un message prêt à partir (`mailto:`).

Le pied de page affiche un petit widget de localisation (aperçu Google Maps, non interactif, qui ouvre Google Maps au clic). Il est alimenté par `mapQuery` dans `company.ts` : les coordonnées exactes fournies par le client (`18.083008399570918,-15.975964810703415`), qui affichent un pin. Pour déplacer le pin, changer ces coordonnées (ou y mettre une adresse).

### Ajouter un produit

1. Ajouter son identifiant dans `ProductId` et une entrée dans `products` (`src/content/products.ts`).
2. Ajouter son texte `{ name, summary, modules? }` dans les trois dictionnaires : `tsc` signale toute langue oubliée.

### Logos des partenaires

Les originaux sont dans `docs/.../assets/logos_parts/`. Ceux affichés (`public/partners/`) sont recadrés et réduits (les PNG d'origine de l'Agence Tekwine et du Ministère des Mines font 2000 × 2000 px et plus d'1 Mo).
