export type RisqueId =
  | "hemorragique"
  | "osseux"
  | "infectieux"
  | "allergique"
  | "metabolique"
  | "cardiovasculaire"
  | "neuro";

export type ProfilId = "patient" | "dentiste" | "pharmacien";

export type Volet = {
  /** Ce qu'il faut vérifier avant tout geste. */
  aVerifier: string[];
  /** La conduite à tenir, dans l'ordre. */
  conduite: string[];
  /** Les erreurs à ne pas commettre. */
  nePasFaire: string[];
  /** Les signes qui doivent déclencher un appel ou une consultation. */
  alerterSi: string[];
};

export type Molecule = {
  dci: string;
  marques: string[];
};

export type EtapeArbre = {
  question: string;
  branches: { si: string; alors: string }[];
};

export type Source = {
  titre: string;
  url?: string;
  annee?: string;
};

/**
 * Un bloc de la fiche détaillée. Dans les textes, « [2] » ou « [1,3] » renvoie
 * aux entrées 2, ou 1 et 3, de la liste `sources` de la fiche.
 */
export type Bloc =
  | { type: "texte"; texte: string }
  | { type: "liste"; intro?: string; items: string[] }
  | { type: "encart"; texte: string; ton?: "alerte" }
  | { type: "tableau"; entetes: string[]; lignes: string[][] }
  | { type: "idees"; items: { idee: string; reponse: string }[] };

export type Section = { titre: string; blocs: Bloc[] };

export type Fiche = {
  slug: string;
  titre: string;
  categorie: string;
  risque: RisqueId;
  /** Libellé court affiché dans le badge, ex. « risque hémorragique ». */
  risqueLabel: string;
  /** Deux lignes maximum : le risque principal, en clair. */
  resume: string;
  molecules: Molecule[];
  /** Mots que les gens tapent réellement — le cœur du moteur de recherche. */
  synonymes: string[];
  volets: Record<ProfilId, Volet>;
  arbre?: EtapeArbre;
  /** Texte complet, sous la synthèse : une liste de sections par profil. */
  details?: Record<ProfilId, Section[]>;
  sources: Source[];
  validePar: string | null;
  maj: string;
  statut: "brouillon" | "valide";
};
