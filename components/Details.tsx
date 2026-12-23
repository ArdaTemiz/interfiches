import { Fragment } from "react";
import type { Bloc, Fiche, ProfilId } from "@/content/types";
import BoutonImprimer from "./BoutonImprimer";
import { PROFILS } from "./Profil";

/** Transforme les marqueurs « [2] » ou « [1,3] » en renvois vers la liste des sources. */
function Texte({ children }: { children: string }) {
  return (
    <>
      {children.split(/\s*(\[\d+(?:,\d+)*\])/).map((morceau, i) => {
        if (!/^\[\d/.test(morceau)) return <Fragment key={i}>{morceau}</Fragment>;
        const numeros = morceau.slice(1, -1).split(",");
        return (
          <sup key={i} className="renvoi">
            {numeros.map((n) => (
              <a key={n} href={`#source-${n}`} aria-label={`Source ${n}`}>
                {n}
              </a>
            ))}
          </sup>
        );
      })}
    </>
  );
}

function RenduBloc({ bloc }: { bloc: Bloc }) {
  switch (bloc.type) {
    case "texte":
      return (
        <p>
          <Texte>{bloc.texte}</Texte>
        </p>
      );
    case "liste":
      return (
        <>
          {bloc.intro && (
            <p className="intro-liste">
              <Texte>{bloc.intro}</Texte>
            </p>
          )}
          <ul>
            {bloc.items.map((item, i) => (
              <li key={i}>
                <Texte>{item}</Texte>
              </li>
            ))}
          </ul>
        </>
      );
    case "encart":
      return (
        <p className={`encart${bloc.ton === "alerte" ? " encart-alerte" : ""}`}>
          <Texte>{bloc.texte}</Texte>
        </p>
      );
    case "tableau":
      return (
        <table className="tableau">
          <thead>
            <tr>
              {bloc.entetes.map((e) => (
                <th key={e} scope="col">
                  <Texte>{e}</Texte>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bloc.lignes.map((ligne, i) => (
              <tr key={i}>
                {ligne.map((cellule, j) => (
                  // data-label sert d'intitulé quand le tableau s'empile sur téléphone.
                  <td key={j} data-label={bloc.entetes[j].replace(/\s*\[.*\]/, "")}>
                    <Texte>{cellule}</Texte>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "idees":
      return (
        <div className="idees">
          {bloc.items.map((it) => (
            <div key={it.idee} className="idee">
              <p className="idee-fausse">« {it.idee} »</p>
              <p>
                <strong>Faux.</strong> <Texte>{it.reponse}</Texte>
              </p>
            </div>
          ))}
        </div>
      );
  }
}

export default function Details({
  details,
  actif,
  choisir,
}: {
  details: NonNullable<Fiche["details"]>;
  actif: ProfilId;
  choisir: (p: ProfilId) => void;
}) {
  return (
    <section className="details" id="detail" aria-labelledby="titre-detail">
      <div className="details-entete">
        <h2 id="titre-detail">La fiche en détail</h2>
        <div className="profils" role="group" aria-label="Profil affiché dans la fiche détaillée">
          {PROFILS.map((p) => (
            <button key={p.id} aria-pressed={actif === p.id} onClick={() => choisir(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        <BoutonImprimer complet />
      </div>

      {PROFILS.map((p) => (
        <div key={p.id} className="detail" hidden={actif !== p.id}>
          <nav className="sommaire" aria-label={`Sommaire ${p.label}`}>
            <ol>
              {details[p.id].map((s, i) => (
                <li key={s.titre}>
                  <a href={`#${p.id}-${i + 1}`}>{s.titre}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="detail-corps">
            <p className="detail-profil">Espace {p.label.toLowerCase()}</p>
            {details[p.id].map((s, i) => (
              <section key={s.titre} id={`${p.id}-${i + 1}`} className="detail-section">
                <h3>{s.titre}</h3>
                {s.blocs.map((b, j) => (
                  <RenduBloc key={j} bloc={b} />
                ))}
              </section>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
