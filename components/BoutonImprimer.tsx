"use client";

import { IconeImprimante } from "./Icones";

/**
 * Pas de génération de PDF côté serveur : la feuille de style d'impression
 * fait le travail et le navigateur propose « Enregistrer en PDF ».
 * La fiche imprimée reste donc toujours identique à la fiche en ligne.
 *
 * Par défaut, seule la synthèse sort (2 pages). Avec `complet`, le détail du
 * profil affiché est ajouté : la feuille de style lit l'attribut posé sur <html>.
 */
export default function BoutonImprimer({ complet = false }: { complet?: boolean }) {
  const imprimer = () => {
    const racine = document.documentElement;
    if (complet) {
      racine.dataset.impression = "complete";
      window.addEventListener("afterprint", () => delete racine.dataset.impression, { once: true });
    }
    window.print();
  };

  return (
    <button className={`bouton${complet ? " bouton-secondaire" : ""}`} onClick={imprimer}>
      <IconeImprimante />
      {complet ? "Imprimer avec le détail" : "Imprimer / Télécharger la fiche"}
    </button>
  );
}
