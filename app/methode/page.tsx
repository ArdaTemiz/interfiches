import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Méthode et sources",
  description: "Comment les fiches Interfiches sont construites, validées et mises à jour.",
};

export default function Page() {
  return (
    <div className="conteneur-etroit section prose">
      <h1 style={{ fontSize: 32 }}>Méthode et sources</h1>
      <p className="chapo">
        Ce qui distingue une fiche utile d'un billet de blog, c'est la traçabilité : d'où vient
        l'information, qui l'a validée, et quand.
      </p>

      <h2>Statut actuel du site</h2>
      <p>
        Les fiches en ligne sont des <strong>brouillons de travail</strong>. Elles ont été rédigées
        pour figer le gabarit et servir de base de relecture. Aucune n'est validée à ce jour :
        chaque fiche porte la mention « brouillon — non validé », et un bandeau d'avertissement est
        affiché sur l'ensemble du site tant que ce n'est pas le cas.
      </p>

      <h2>Le circuit de validation</h2>
      <ul>
        <li>Rédaction d'une première version dans le gabarit commun aux trois volets.</li>
        <li>Relecture et correction par un professionnel de la discipline concernée.</li>
        <li>Ajout des références : recommandations professionnelles et sources institutionnelles.</li>
        <li>Signature nominative : nom, qualité et date figurent au pied de la fiche.</li>
        <li>Passage du statut en « validé » et retrait de l'avertissement.</li>
      </ul>

      <h2>Sources retenues</h2>
      <p>
        Les fiches s'appuieront exclusivement sur des recommandations professionnelles et des
        sources institutionnelles françaises, citées avec leur date. Les références précises sont à
        établir avec le professionnel référent avant la mise en ligne publique ; le champ
        « Sources » de chaque fiche est aujourd'hui volontairement vide plutôt que rempli
        approximativement.
      </p>

      <h2>Mise à jour</h2>
      <p>
        Chaque fiche porte sa date de dernière mise à jour. Le contenu est versionné : chaque
        modification est historisée, ce qui permet de savoir précisément ce qui a changé et quand.
        Une revue complète est prévue au moins une fois par an, et sans délai en cas d'évolution
        des recommandations.
      </p>

      <h2>Ce que le site ne fait pas</h2>
      <ul>
        <li>Il ne remplace pas l'examen clinique ni le résumé des caractéristiques du produit.</li>
        <li>Il ne délivre aucun avis individuel et ne se substitue pas au prescripteur.</li>
        <li>Il ne recueille, ne stocke et ne transmet aucune donnée de santé.</li>
        <li>Il ne vise pas l'exhaustivité : dix classes à fort enjeu, pas un catalogue.</li>
      </ul>

      <p style={{ marginTop: 28 }}>
        <Link href="/classes/">Voir les fiches</Link>
      </p>
    </div>
  );
}
