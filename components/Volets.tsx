"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Fiche, ProfilId, Volet } from "@/content/types";
import Details from "./Details";
import { PROFILS, useProfil } from "./Profil";

const RUBRIQUES: { cle: keyof Volet; titre: string; classe?: string }[] = [
  { cle: "aVerifier", titre: "À vérifier" },
  { cle: "conduite", titre: "Conduite à tenir" },
  { cle: "nePasFaire", titre: "À ne pas faire", classe: "negative" },
  { cle: "alerterSi", titre: "Alerter si", classe: "alerte" },
];

/**
 * Les trois volets, puis `children` (l'arbre décisionnel), puis la fiche
 * détaillée : le profil affiché est commun à la synthèse et au détail.
 */
export default function Volets({ fiche, children }: { fiche: Fiche; children?: ReactNode }) {
  const { profil } = useProfil();
  const [actif, setActif] = useState<ProfilId>("patient");

  // Le profil mémorisé n'est connu qu'après montage : on aligne l'onglet dessus.
  useEffect(() => {
    if (profil) setActif(profil);
  }, [profil]);

  return (
    <>
      <div className="onglets" role="tablist" aria-label="Volets de la fiche">
        {PROFILS.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={actif === p.id}
            onClick={() => setActif(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="volets avec-separateurs">
        {PROFILS.map((p) => (
          <section
            key={p.id}
            className={`volet${profil === p.id ? " en-avant" : ""}`}
            hidden={actif !== p.id}
            aria-label={`Volet ${p.label}`}
          >
            <h3 className="volet-titre">
              <span className="puce" aria-hidden="true" />
              {p.label}
            </h3>

            {RUBRIQUES.map((r) => {
              const lignes = fiche.volets[p.id][r.cle];
              if (lignes.length === 0) return null;
              return (
                <div key={r.cle} className={`rubrique${r.classe ? " " + r.classe : ""}`}>
                  <h4>{r.titre}</h4>
                  <ul>
                    {lignes.map((ligne, i) => (
                      <li key={i}>{ligne}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </section>
        ))}
      </div>

      {children}

      {fiche.details && <Details details={fiche.details} actif={actif} choisir={setActif} />}
    </>
  );
}
