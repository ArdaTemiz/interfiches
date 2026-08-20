import type { Fiche } from "@/content/types";

/** Minuscules, sans accents, sans ponctuation : « Hémorragique » → « hemorragique ». */
export function normalise(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['\u2019\-]/g, " ")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Distance de Levenshtein plafonnée : on s'arrête dès qu'on dépasse `max`,
 * ce qui évite de calculer une matrice complète pour des mots sans rapport.
 */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let ligneMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cout = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cout);
      ligneMin = Math.min(ligneMin, cur[j]);
    }
    if (ligneMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

/** Tolérance aux fautes de frappe, proportionnée à la longueur du mot. */
function marge(mot: string): number {
  if (mot.length <= 3) return 0;
  if (mot.length <= 5) return 1;
  return 2;
}

type Champ = { texte: string; poids: number };

function champs(f: Fiche): Champ[] {
  const out: Champ[] = [{ texte: f.titre, poids: 10 }];
  for (const m of f.molecules) {
    out.push({ texte: m.dci, poids: 9 });
    for (const marque of m.marques) out.push({ texte: marque, poids: 9 });
  }
  for (const s of f.synonymes) out.push({ texte: s, poids: 8 });
  out.push({ texte: f.categorie, poids: 4 });
  out.push({ texte: f.risqueLabel, poids: 3 });
  out.push({ texte: f.resume, poids: 1 });
  return out;
}

export type Resultat = {
  fiche: Fiche;
  score: number;
  /** Ce qui a déclenché la correspondance, affiché sous le titre. */
  extrait: string | null;
};

/**
 * Score d'un terme contre un champ : préfixe > mot entier > sous-chaîne >
 * approximatif. Le poids du champ départage un nom de molécule d'un résumé.
 */
function scoreTerme(terme: string, champ: Champ): number {
  const texte = normalise(champ.texte);
  if (!texte) return 0;
  const mots = texte.split(" ");

  if (texte === terme) return champ.poids * 4;
  for (const mot of mots) {
    if (mot === terme) return champ.poids * 3;
  }
  for (const mot of mots) {
    if (mot.startsWith(terme) && terme.length >= 3) return champ.poids * 2.5;
  }
  if (texte.includes(terme) && terme.length >= 4) return champ.poids * 1.5;

  const m = marge(terme);
  if (m > 0) {
    for (const mot of mots) {
      if (distance(terme, mot, m) <= m) return champ.poids * 1.2;
    }
  }
  return 0;
}

export function rechercher(fiches: Fiche[], requete: string): Resultat[] {
  const q = normalise(requete);
  if (q.length < 2) return [];
  const termes = q.split(" ").filter((t) => t.length >= 2);
  if (termes.length === 0) return [];

  const resultats: Resultat[] = [];

  for (const fiche of fiches) {
    const cs = champs(fiche);
    let total = 0;
    let meilleur: { texte: string; score: number } | null = null;

    for (const terme of termes) {
      let meilleurTerme = 0;
      for (const champ of cs) {
        const s = scoreTerme(terme, champ);
        if (s > meilleurTerme) meilleurTerme = s;
        if (s > 0 && champ.poids >= 8 && (!meilleur || s > meilleur.score)) {
          meilleur = { texte: champ.texte, score: s };
        }
      }
      // Un terme sans aucune correspondance disqualifie la fiche.
      if (meilleurTerme === 0) {
        total = 0;
        break;
      }
      total += meilleurTerme;
    }

    if (total > 0) {
      const extrait =
        meilleur && normalise(meilleur.texte) !== normalise(fiche.titre) ? meilleur.texte : null;
      resultats.push({ fiche, score: total, extrait });
    }
  }

  return resultats.sort((a, b) => b.score - a.score || a.fiche.titre.localeCompare(b.fiche.titre));
}
