# Structure générale du site — Fiches médicaments interprofessionnelles

Document de cadrage. Version 1 — 15/08/2026.

---

## 1. Le concept en une phrase

Un site public et gratuit où l'on tape le nom d'un médicament ou d'une classe
de médicaments, et où l'on obtient immédiatement une fiche synthétique en trois
volets — **patient**, **chirurgien-dentiste**, **pharmacien** — indiquant les
risques et la conduite à tenir en contexte de soins dentaires. Consultable sur
ordinateur comme sur téléphone, imprimable en un clic.

## 2. Ce que le site est / n'est pas

| Le site EST | Le site N'EST PAS |
|---|---|
| Un outil de référence rapide, en accès libre | Une base de données exhaustive type Vidal |
| Centré sur ~10 classes de médicaments à fort enjeu dentaire | Un catalogue de 40 000 spécialités |
| Sans compte, sans inscription, sans donnée personnelle | Un logiciel métier / dossier patient |
| Une aide à la décision, sourcée et datée | Une prescription ou un avis médical individuel |

**Conséquence directe :** aucune donnée de santé n'est stockée. Pas de RGPD
lourd, pas d'hébergement HDS, pas d'authentification. C'est ce qui permet
d'aller vite.

## 3. Les trois publics

Un même contenu, trois angles de lecture. Ils doivent tous rester visibles
(un pharmacien a intérêt à savoir ce que le dentiste va vérifier), mais on met
en avant celui qui correspond au visiteur.

- **Patient** — ce qu'il doit signaler, ce qu'il ne doit surtout pas faire
  (ex. arrêter son traitement seul), les signes qui doivent l'alerter après
  l'intervention.
- **Chirurgien-dentiste** — ce qu'il doit vérifier avant l'acte, les examens ou
  contacts nécessaires, les précautions per- et post-opératoires, quand référer.
- **Pharmacien** — ce qu'il doit vérifier à la délivrance, les interactions à
  surveiller, le conseil à donner au comptoir.

## 4. Architecture des pages

```
/                          Accueil — barre de recherche + accès direct aux classes
/recherche?q=…             Résultats de recherche
/fiche/[slug]              LA fiche (le cœur du site)
/classes                   Index de toutes les fiches
/methode                   Sources, méthode, comité de validation, dates de MàJ
/a-propos                  Le projet, qui est derrière
/mentions-legales          Mentions légales + avertissement médical + contact
```

Sept pages. C'est tout. Le reste est du contenu.

### 4.1 Accueil

- Une barre de recherche large, au centre, focus automatique au chargement.
- Sous la barre : les 10 classes en accès direct (une grille de cartes).
- Un sélecteur discret « Je suis : Patient · Dentiste · Pharmacien » qui
  mémorise le choix (localStorage) et ouvre les fiches directement sur le bon
  volet.
- Rien d'autre. Pas de carrousel, pas d'actualités.

### 4.2 Recherche

- Résultats **instantanés à la frappe** (pas de bouton « rechercher »).
- Tolérante aux fautes de frappe et aux accents (« coumadine », « xarelto »,
  « anti coagulant » → tous mènent à la fiche Anticoagulants).
- Chaque résultat affiche : nom de la classe, badge de risque, molécules
  concernées.
- Navigation clavier (flèches + Entrée) pour les pros qui vont vite.

### 4.3 La fiche — structure type

C'est le gabarit unique, identique pour toutes les classes :

```
┌────────────────────────────────────────────────┐
│ NOM DE LA CLASSE            [badge de risque]  │
│ Molécules / noms commerciaux concernés         │
│ Résumé en 2 lignes : le risque principal       │
├────────────────────────────────────────────────┤
│  [ Patient ] [ Dentiste ] [ Pharmacien ]       │  ← onglets sur mobile
│                                                │     colonnes sur desktop
│  • À vérifier absolument                       │
│  • Conduite à tenir                            │
│  • Ce qu'il ne faut pas faire                  │
│  • Quand alerter / référer                     │
├────────────────────────────────────────────────┤
│  ARBRE DÉCISIONNEL (si pertinent)              │
│  schéma cliquable ou dépliable                 │
├────────────────────────────────────────────────┤
│  Sources · Validé par · Mis à jour le …        │
│  [ Imprimer / Télécharger la fiche PDF ]       │
└────────────────────────────────────────────────┘
```

Contraintes de rédaction :

- Une fiche tient sur **un écran par volet**, deux pages A4 à l'impression max.
- Phrases courtes, listes à puces, verbes d'action. Pas de paragraphes.
- Chaque affirmation clinique renvoie à une source (ANSM, HAS, SFCO…).

### 4.4 Impression / PDF

Une feuille de style `@media print` dédiée : les trois volets s'impriment côte
à côte, sans navigation ni boutons, avec l'URL et la date en pied de page.
Le bouton « Télécharger » déclenche simplement l'impression navigateur →
« Enregistrer en PDF ». Zéro backend, résultat propre, toujours à jour.

Option ultérieure : un PDF « fiche patient » séparé, en gros caractères, que le
professionnel remet en main propre.

## 5. Modèle de données d'une fiche

Chaque fiche est un fichier structuré (un par classe) :

```yaml
slug: anticoagulants-oraux
titre: Anticoagulants oraux
categorie: Hémostase
risque_principal: hémorragique          # sert au badge couleur
resume: "…"                             # 2 lignes max
molecules:
  - dci: warfarine
    marques: [Coumadine]
  - dci: rivaroxaban
    marques: [Xarelto]
synonymes: [AVK, AOD, NACO, anticoagulant, fluidifiant du sang]

volets:
  patient:
    a_verifier: []
    conduite: []
    ne_pas_faire: []
    alerter_si: []
  dentiste:
    …
  pharmacien:
    …

arbre_decisionnel: …                    # optionnel
sources:
  - { titre: "…", url: "…", date: 2025-… }
valide_par: "Dr … , chirurgien-dentiste"
maj: 2026-…
```

Le champ `synonymes` est essentiel : c'est lui qui fait que la recherche
« marche » quel que soit le mot employé par le patient.

## 6. Contenu — les 10 premières classes (à valider)

Proposition de départ, à arbitrer avec le professionnel qui valide :

1. Anticoagulants oraux (AVK + AOD)
2. Antiagrégants plaquettaires
3. Bisphosphonates et anti-résorbeurs osseux
4. Corticoïdes au long cours
5. Immunosuppresseurs / biothérapies
6. Antibiotiques et allergies (pénicillines)
7. Antidiabétiques (dont insuline)
8. Antihypertenseurs
9. Psychotropes (dont benzodiazépines)
10. Traitements en cours de radiothérapie / chimiothérapie cervico-faciale

**Le contenu est le vrai travail du projet.** Le site est rapide à faire ; les
fiches, non — elles doivent être rédigées et validées par un professionnel.

## 7. Choix techniques

| Besoin | Choix | Pourquoi |
|---|---|---|
| Site | Next.js (App Router), pages statiques | Rapide, SEO natif, hébergement gratuit |
| Contenu | Fichiers versionnés (MDX/YAML) dans le dépôt | Historique des modifications = traçabilité médicale |
| Recherche | Index côté client (FlexSearch ou Fuse.js) | ~10-50 fiches → instantané, zéro serveur, marche hors ligne |
| Style | Tailwind CSS | Épuré, responsive par défaut |
| PDF | CSS `@media print` | Rien à maintenir, toujours synchrone avec la fiche |
| Hébergement | Vercel ou Netlify | Gratuit à cette échelle, déploiement en une commande |
| Backend | **Aucun en V1** | Pas de compte, pas de donnée → pas de serveur |

Pas de base de données, pas d'API, pas d'authentification en V1. C'est
volontaire : ça divise le temps de développement et supprime toute la surface
réglementaire.

Si l'édition des fiches doit être faite par un non-développeur, on ajoute un
CMS headless (Sanity, Directus) — à décider selon qui rédige.

## 8. Identité visuelle

- Fond clair, beaucoup de blanc, une seule couleur d'accent.
- Typographie large et lisible (les fiches se lisent debout, au comptoir).
- Badges de risque colorés et cohérents : hémorragique, infectieux, osseux…
- Mobile d'abord : la moitié des consultations se feront téléphone en main.
- Aucune animation superflue. On cherche la vitesse de consultation.

## 9. Phasage

**V0 — Contenu (le plus long)**
Rédiger et faire valider les 10 fiches dans le gabarit ci-dessus.
À lancer en parallèle du développement, pas après.

**V1 — Le site (l'objectif)**
Accueil + recherche instantanée + fiches + impression + pages légales.
Statique, sans compte. C'est la version décrite dans les vocaux.

**V2 — Confort**
Arbres décisionnels interactifs, mode hors ligne (PWA), partage d'un lien
direct vers un volet précis, extension à 20-30 classes, retours des
utilisateurs pros.

**V3 — Espace professionnel (optionnel, à décider plus tard)**
Comptes cabinets, fiches personnalisées au logo, éventuellement échange de
documents entre cabinets. ⚠️ Dès qu'un document nommant un patient transite,
on bascule dans les données de santé : hébergement certifié HDS, DPO, registre
de traitement, consentement. C'est un projet à part entière, pas une simple
fonctionnalité à ajouter.

## 10. Modèle économique (piste, pas urgent)

Le site reste gratuit et ouvert — c'est ce qui fait son intérêt et son
référencement. Les options monétisables viennent à côté :

- Version « pro » : fiches à l'en-tête du cabinet, kits patients imprimables.
- Licence pour groupements de pharmacies, réseaux de soins, écoles dentaires.
- Contenu de formation continue.
- ⚠️ **Pas de publicité pour des médicaments** : la publicité auprès du public
  est strictement encadrée par le Code de la santé publique et l'ANSM. Un
  sponsoring mal cadré ferait perdre toute crédibilité au site, et pose un
  problème réglementaire réel.

## 11. Points réglementaires à ne pas oublier (V1)

1. **Avertissement médical** visible sur chaque fiche : information générale,
   ne remplace pas un avis professionnel individuel.
2. **Sources datées** sur chaque fiche + page « Méthode » expliquant comment
   elles sont établies et révisées.
3. **Validation par un professionnel identifié** (nom, qualité) — c'est ce qui
   distingue le site d'un blog.
4. **Mentions légales** : éditeur, directeur de publication, hébergeur, contact.
5. **Aucune donnée personnelle collectée** → bandeau cookies inutile si on
   choisit une analytique sans cookie (Plausible, Umami) ou aucune.

## 12. Décisions à prendre pour démarrer

- [ ] Confirmer la liste des 10 classes.
- [ ] Qui rédige les fiches ? Qui les valide et signe ?
- [ ] Nom de domaine et nom du site.
- [ ] Qui édite le contenu à terme (développeur = fichiers / non-technique = CMS) ?
- [ ] Une seule fiche pilote rédigée en entier, pour figer le gabarit avant
      d'écrire les neuf autres.
