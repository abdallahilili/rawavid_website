# Refonte du site Rawafid — design

Statut : approuvé par le client (approche A) le 2026-12-11.

## Intention

Le site actuel ne respecte pas le guide d'identité (`docs/روافد — دليل الهوية/`) et contient du contenu inventé. On le refait complètement pour qu'il (1) applique l'identité visuelle à la lettre, (2) ne dise que des choses vraies et vérifiables, (3) présente les 7 partenaires et les 12 produits fournis par le client.

## Objectifs

- Appliquer le guide : Cairo, palette navy / technical-blue / desert-sand / warm-ivory / paper, rendu plat (ni dégradé, ni ombre, ni effet 3D), répartition 60 % clair / 30 % navy / 10 % sable, rayons 8 px (boutons, champs) et 16 px (cartes), échelle d'espacement 8-16-24-40-64.
- Aucune donnée inventée : plus de chiffres (clients, projets, patients, étudiants, pourcentages), plus de témoignages, plus de coordonnées factices, plus de liens morts.
- Aucun emoji.
- Trois langues : arabe (défaut, RTL), français, anglais.
- Les règles ci-dessus sont vérifiées automatiquement (`npm run check:content`).

## Hors périmètre

- Nouveau logo ou redessin du symbole (le guide prévoit qu'un designer s'en charge).
- Backend, CMS, routage multi-pages, analytics.
- Captures d'écran des produits (aucune n'est fournie).

## Anti-objectifs (échec même si « ça marche »)

- Un chiffre, un nom de client ou une citation qui ne vient pas du client.
- Un bouton ou formulaire qui simule une action (l'ancien formulaire affichait « envoyé » sans rien envoyer).
- Une couleur ou une ombre hors guide.

## Contraintes

- Garder Vite 5, React 18, TypeScript. Tailwind est configuré mais inutilisé : on le retire.
- Le symbole se prend tel quel dans `docs/.../assets/Logos/` ; jamais déformé ni recoloré hors des variantes du guide.
- Le nom légal « شركة روافد للخدمات العامة — ش.ذ.م.م » apparaît dans le pied de page.
- Les logos partenaires `agence_tekwine.png` et `ministere_mines.png` (2000×2000, 1 à 1,5 Mo) sont recadrés et réduits ; le logo du ministère a un texte sombre, donc fond clair uniquement.

## Approches considérées

| | Approche | Compromis |
|---|---|---|
| **A (retenue)** | Garder Vite + React + TS, réécrire les sections sur les tokens du guide, contenu dans des fichiers typés | Peu de risque, déploiement Vercel inchangé |
| B | Migrer vers Next.js | Meilleur SEO, mais migration lourde pour un site d'une page |
| C | Relooking sans changer la structure | Ne répond pas à « complètement » |

## Design retenu

Page unique, sections dans cet ordre :

1. **Hero** : tagline du guide « شريك نحو التحول الرقمي » en titre, phrase d'identité tirée du guide (les rivières qui se rejoignent), deux boutons, et en fond les anneaux concentriques du pied de l'entête officielle (`components/ui/Rings`), coupés au coin de la page (coin inférieur de l'extrémité « fin » : à gauche en arabe, à droite en français et en anglais). Animation : entrée échelonnée des anneaux, deux ondes émises depuis le point navy, pulsation du point ; tout est désactivé sous `prefers-reduced-motion`. Une règle fine avec un segment sable ferme le bloc, comme sur l'entête. Pas de statistiques.
2. **Produits** : 12 produits, filtre par secteur (Éducation, Télécoms et réseaux, Transport et logistique, Commerce et gestion, Santé, Services et tourisme). Pictogrammes `lucide-react`. Le Système d'information MPG et la maintenance FTTH listent les modules fournis par le client. Les descriptions ne contiennent que ce que le client a écrit.
3. **Partenaires** : bandeau des 7 logos qui défile horizontalement en continu, logos en niveaux de gris ; au survol (ou au focus clavier) le défilement s'arrête, le logo survolé retrouve ses couleurs et son nom s'affiche. Mouvement réduit : grille fixe. Écran tactile : noms toujours visibles. (Demande du client du 2026-12-12.)
4. **Services** (section navy) : les six services déjà présents sur le site, sans « 24/7 ».
5. **Méthode** : cinq étapes.
6. **Technologies** : puces texte groupées (plus de logos chargés depuis un CDN).
7. **FAQ** : `<details>` natif, réponses sans délais ni tarifs chiffrés.
8. **Contact** : formulaire qui ouvre le client mail vers `company.email`. Tant que `company.email` est vide, le formulaire n'est pas affiché et seule la ville (Nouakchott) apparaît.
9. **Pied de page** (navy) : logo inversé, nom légal, ville, navigation. Pas de réseaux sociaux (aucun lien réel connu).

Supprimés : Stats, Témoignages, Pourquoi nous (remplacé par la phrase d'identité du hero), curseur fluide WebGL, particules, bot FAQ, icônes sociales factices.

Technique : CSS par composant avec propriétés logiques (`inline-start/end`) pour que RTL/LTR n'aient aucune règle spéciale ; toutes les couleurs via `var(--token)` ; dictionnaire `ar` comme source de vérité du type, `fr` et `en` typés dessus.

## Appels faits par le builder (à confirmer par le client)

- Le logo `agence_tekwine.png` porte le texte « الوكالة الوطنية للتكوين التقني والمهني » ; en fr/en on affiche « Agence Tekwine » comme écrit par le client.
- L'acronyme « EETFP-MPG » n'est pas développé (le développement exact n'est pas connu).
- « Masar » : la mention « pour prime commercial et tourisme » est ambiguë ; le site écrit « Commerce et tourisme ».
- Services et technologies sont repris de l'ancien site, non vérifiés.
- Le regroupement des produits par secteur est une classification du builder.
- L'anglais de la tagline est une traduction du builder (le guide ne fournit que l'arabe et le français).

## À renseigner par le client

`src/content/company.ts` : `email` (obligatoire pour activer le formulaire), `phone`, `whatsapp`.
