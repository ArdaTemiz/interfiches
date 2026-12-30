import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fiches, ficheBySlug } from "@/content/fiches";
import Volets from "@/components/Volets";
import BoutonImprimer from "@/components/BoutonImprimer";

export function generateStaticParams() {
  return fiches.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fiche = ficheBySlug(slug);
  if (!fiche) return {};
  return { title: fiche.titre, description: fiche.resume };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const fiche = ficheBySlug(slug);
  if (!fiche) notFound();

  const dateFr = new Date(fiche.maj).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="conteneur">
      <nav className="fil">
        <Link href="/">Accueil</Link> · <Link href="/classes/">Les fiches</Link> ·{" "}
        {fiche.categorie}
      </nav>

      <header className="fiche-entete">
        <div className="haut">
          <span className={`badge badge-gros risque-${fiche.risque}`}>{fiche.risqueLabel}</span>
          <span className="badge badge-neutre">{fiche.categorie}</span>
          {fiche.statut === "brouillon" && (
            <span className="badge badge-brouillon">Brouillon — non validé</span>
          )}
        </div>

        <h1>{fiche.titre}</h1>
        <p className="fiche-resume">{fiche.resume}</p>

        <div className="molecules-liste">
          {fiche.molecules.map((m) => (
            <span key={m.dci} className="molecule">
              <strong>{m.dci}</strong>
              {m.marques.length > 0 && ` — ${m.marques.join(", ")}`}
            </span>
          ))}
        </div>
      </header>

      <div className="barre-actions">
        <p
          className="indice-colonnes"
          style={{ margin: 0, fontSize: 14, color: "var(--texte-faible)" }}
        >
          Les trois volets sont affichés côte à côte sur grand écran et à l'impression.
        </p>
        <div className="boutons">
          {fiche.details && (
            <a className="bouton bouton-secondaire" href="#detail">
              Lire la fiche en détail
            </a>
          )}
          <BoutonImprimer />
        </div>
      </div>

      <Volets fiche={fiche}>
        {fiche.arbre && (
          <section className="arbre">
            <h3>Arbre décisionnel</h3>
            <p className="question">{fiche.arbre.question}</p>
            <div className="branches">
              {fiche.arbre.branches.map((b, i) => (
                <div key={i} className="branche">
                  <span className="si">{b.si}</span>
                  <span className="fleche" aria-hidden="true">→</span>
                  <span className="alors">{b.alors}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </Volets>

      {fiche.sources.length > 0 && (
        <section className="sources" id="sources">
          <h2>Sources</h2>
          <ol>
            {fiche.sources.map((s, i) => (
              <li key={s.titre} id={`source-${i + 1}`}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.titre}
                  </a>
                ) : (
                  s.titre
                )}
                {s.annee && `, ${s.annee}`}
              </li>
            ))}
          </ol>
        </section>
      )}

      <dl className="fiche-pied">
        {fiche.sources.length === 0 && (
          <div>
            <dt>Sources</dt>
            <dd>À compléter par le professionnel référent.</dd>
          </div>
        )}
        <div>
          <dt>{fiche.validePar ? "Rédaction" : "Validation"}</dt>
          <dd>{fiche.validePar ?? "Fiche non validée à ce jour."}</dd>
        </div>
        <div>
          <dt>Mise à jour</dt>
          <dd>{dateFr}</dd>
        </div>
      </dl>

      <p className="avertissement">
        <strong>Avertissement.</strong> Cette fiche est une information générale de synthèse. Elle
        ne remplace ni l'examen clinique, ni le résumé des caractéristiques du produit, ni l'avis
        du prescripteur. Aucune décision d'arrêt ou de modification de traitement ne doit être
        prise à partir de cette page. En cas d'urgence, appelez le 15.
      </p>

      <div className="impression-pied">
        Odontopharm — {fiche.titre} — mis à jour le {dateFr}. Document imprimé depuis le site,
        vérifier la version en ligne avant utilisation.
      </div>
    </article>
  );
}
