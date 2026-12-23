# Odontopharm

Site public de fiches médicaments à destination croisée patient / chirurgien-dentiste /
pharmacien. Un moteur de recherche, une fiche par classe de médicaments, imprimable en un clic.

Le cadrage complet du projet est dans [STRUCTURE-PROJET.md](STRUCTURE-PROJET.md).

> ⚠️ **Les fiches sont des brouillons non validés.** Elles ont été rédigées pour figer le gabarit
> et servir de base de relecture. Chacune doit être corrigée, sourcée et signée par un
> professionnel référent avant toute mise en ligne publique.

## Démarrer

```bash
npm install
```

```bash
npm run dev
```

Le site tourne sur http://localhost:3210.

Pour générer la version statique (dossier `out/`, déployable tel quel sur Vercel, Netlify ou
n'importe quel hébergement de fichiers) :

```bash
npm run build
```

## Comment c'est fait

Pas de base de données, pas d'API, pas de compte utilisateur. Le site est entièrement statique :
c'est ce qui le rend rapide, gratuit à héberger, et sans surface réglementaire liée aux données
de santé.

| | |
|---|---|
| Framework | Next.js 15 (App Router), export statique |
| Contenu | fichiers TypeScript versionnés, un objet par classe |
| Recherche | index côté client, sans dépendance externe |
| Styles | une feuille CSS unique, variables CSS |
| PDF | feuille de style `@media print` — pas de génération serveur |

## Organisation

```
content/
  types.ts        Le modèle d'une fiche
  anticoagulants.ts, bisphosphonates.ts   Les deux fiches (c'est ici qu'on écrit)
  fiches.ts       La liste des fiches affichées
lib/
  search.ts       Normalisation, tolérance aux fautes, scoring
components/       Entête, recherche, volets, cartes
app/
  page.tsx              Accueil : recherche + les deux fiches
  fiche/[slug]/         La fiche
  classes/              Liste des fiches
  methode/              Sources, circuit de validation
  a-propos/
  mentions-legales/     ⚠️ contient des champs « à compléter »
  globals.css           Tout le style, y compris l'impression
```

## Ajouter ou modifier une fiche

Tout se passe dans `content/`, un fichier par fiche, à déclarer dans `fiches.ts`. Une fiche est un objet ; le type `Fiche`
(`content/types.ts`) garantit qu'aucune rubrique n'est oubliée — si le contenu est incomplet, le
build échoue.

Points d'attention :

- **`synonymes`** est le champ le plus important pour la recherche. Il faut y mettre les mots que
  les gens tapent réellement : « fluidifiant du sang », « sang trop liquide », les fautes
  d'orthographe courantes, les abréviations. La recherche tolère déjà les accents et les fautes
  de frappe, mais pas un mot absent.
- **`details`** (facultatif) contient le texte complet, profil par profil, affiché sous la synthèse.
  « [2] » dans un texte renvoie à la 2ᵉ entrée de `sources` : ne pas réordonner cette liste sans
  corriger les renvois.
- **`statut`** passe à `"valide"` uniquement une fois la fiche relue et signée. Renseigner alors
  `validePar` (nom et qualité) et remplir `sources`.
- Le bandeau d'avertissement du site disparaîtra quand toutes les fiches seront validées — voir
  `app/layout.tsx`.

## Reste à faire avant mise en ligne

- [ ] Relecture, correction et validation des deux fiches par les professionnels référents.
- [ ] Compléter les mentions légales (éditeur, directeur de publication, hébergeur, licence).
- [ ] Choisir le nom de domaine.
- [ ] Retirer le bandeau « version de travail » une fois la validation faite.
