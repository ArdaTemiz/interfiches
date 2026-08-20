"use client";

import { IconeImprimante } from "./Icones";

/**
 * Pas de génération de PDF côté serveur : la feuille de style d'impression
 * fait le travail et le navigateur propose « Enregistrer en PDF ».
 * La fiche imprimée reste donc toujours identique à la fiche en ligne.
 */
export default function BoutonImprimer() {
  return (
    <button className="bouton" onClick={() => window.print()}>
      <IconeImprimante />
      Imprimer / Télécharger la fiche
    </button>
  );
}
