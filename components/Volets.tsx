"use client";

import { useEffect, useState } from "react";
import type { Fiche, ProfilId, Volet } from "@/content/types";
import { PROFILS, useProfil } from "./Profil";

const RUBRIQUES: { cle: keyof Volet; titre: string; classe?: string }[] = [
  { cle: "aVerifier", titre: "À vérifier" },
  { cle: "conduite", titre: "Conduite à tenir" },
  { cle: "nePasFaire", titre: "À ne pas faire", classe: "negative" },
  { cle: "alerterSi", titre: "Alerter si", classe: "alerte" },
];

export default function Volets({ fiche }: { fiche: Fiche }) {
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
    </>
  );
}
