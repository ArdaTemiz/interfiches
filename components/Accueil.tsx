"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Fiche } from "@/content/types";
import { rechercher } from "@/lib/search";
import { IconeLoupe } from "./Icones";
import SelecteurProfil from "./SelecteurProfil";
import CarteFiche from "./CarteFiche";

const EXEMPLES = ["anticoagulant", "Xarelto", "bisphosphonate", "diabète", "allergie pénicilline"];

export default function Accueil({ fiches }: { fiches: Fiche[] }) {
  const [requete, setRequete] = useState("");
  const [indexActif, setIndexActif] = useState(0);
  const champRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const resultats = useMemo(() => rechercher(fiches, requete), [fiches, requete]);
  const enRecherche = requete.trim().length >= 2;

  useEffect(() => setIndexActif(0), [requete]);

  // Le champ est l'action principale de la page : on y place le curseur d'emblée.
  useEffect(() => {
    if (window.matchMedia("(min-width: 900px)").matches) champRef.current?.focus();
  }, []);

  const clavier = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!enRecherche || resultats.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndexActif((i) => (i + 1) % resultats.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndexActif((i) => (i - 1 + resultats.length) % resultats.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      router.push(`/fiche/${resultats[indexActif].fiche.slug}/`);
    } else if (e.key === "Escape") {
      setRequete("");
    }
  };

  return (
    <>
      <section className="hero">
        <div className="conteneur">
          <h1>Un médicament, trois regards.</h1>
          <p className="accroche">
            Tapez une classe, une molécule ou un nom commercial : vous obtenez ce que le patient,
            le chirurgien-dentiste et le pharmacien doivent vérifier avant un soin dentaire.
          </p>

          <div className="recherche">
            <div className="recherche-champ">
              <IconeLoupe />
              <input
                ref={champRef}
                type="search"
                value={requete}
                onChange={(e) => setRequete(e.target.value)}
                onKeyDown={clavier}
                placeholder="Anticoagulant, Xarelto, bisphosphonate…"
                aria-label="Rechercher un médicament ou une classe"
                autoComplete="off"
                spellCheck={false}
              />
              {requete && (
                <button
                  className="recherche-effacer"
                  onClick={() => {
                    setRequete("");
                    champRef.current?.focus();
                  }}
                >
                  Effacer
                </button>
              )}
            </div>

            {!enRecherche && (
              <div className="recherche-aide">
                <span>Essayez :</span>
                {EXEMPLES.map((ex) => (
                  <button key={ex} className="puce-exemple" onClick={() => {
                    setRequete(ex);
                    champRef.current?.focus();
                  }}>
                    {ex}
                  </button>
                ))}
              </div>
            )}

            {enRecherche && (
              <div className="resultats">
                {resultats.length > 0 ? (
                  <>
                    <p className="resultats-titre">
                      {resultats.length} fiche{resultats.length > 1 ? "s" : ""}
                    </p>
                    {resultats.map((r, i) => (
                      <Link
                        key={r.fiche.slug}
                        href={`/fiche/${r.fiche.slug}/`}
                        className={`resultat${i === indexActif ? " actif" : ""}`}
                        onMouseEnter={() => setIndexActif(i)}
                      >
                        <span className="resultat-haut">
                          <span className="resultat-titre">{r.fiche.titre}</span>
                          <span className={`badge risque-${r.fiche.risque}`}>{r.fiche.risqueLabel}</span>
                        </span>
                        <span className="resultat-extrait">
                          {r.extrait ? (
                            <>
                              correspond à <strong>{r.extrait}</strong>
                            </>
                          ) : (
                            r.fiche.categorie
                          )}
                        </span>
                      </Link>
                    ))}
                  </>
                ) : (
                  <div className="vide">
                    <p style={{ margin: 0 }}>
                      Aucune fiche pour « {requete.trim()} ».
                    </p>
                    <p style={{ margin: "6px 0 0", fontSize: 14 }}>
                      Dix classes sont couvertes pour l'instant.{" "}
                      <Link href="/classes/">Voir la liste complète</Link>
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {!enRecherche && (
            <div className="profil-ligne">
              <span className="libelle">Je suis</span>
              <SelecteurProfil />
            </div>
          )}
        </div>
      </section>

      {!enRecherche && (
        <section className="section">
          <div className="conteneur">
            <div className="section-entete">
              <h2>Les dix classes couvertes</h2>
              <p>Classées par enjeu en pratique dentaire</p>
            </div>
            <div className="grille">
              {fiches.map((f) => (
                <CarteFiche key={f.slug} fiche={f} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
