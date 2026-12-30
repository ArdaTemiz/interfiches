import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Méthode et sources",
  description: "Comment les fiches Odontopharm sont construites et mises à jour.",
};

export default function Page() {
  return (
    <div className="conteneur-etroit section prose">
      <h1 style={{ fontSize: 32 }}>Méthode et sources</h1>
      <p className="chapo">
        Ce qui distingue une fiche utile d'un billet de blog, c'est la traçabilité : d'où vient
        l'information, qui l'a rédigée, et quand.
      </p>

      <h2>Comment une fiche est faite</h2>
      <ul>
        <li>Un pharmacien rédige le texte de fond.</li>
        <li>Une synthèse en trois volets et un arbre décisionnel en sont tirés.</li>
        <li>Les références sont ajoutées, avec un lien vers le document d'origine.</li>
        <li>L'origine du texte et la date de mise à jour figurent au pied de la fiche.</li>
      </ul>

      <h2>Sources retenues</h2>
      <p>
        Les fiches s'appuient sur des recommandations professionnelles, des sources
        institutionnelles françaises et des publications scientifiques, citées avec leur date et un
        lien vers le document d'origine. Dans le texte détaillé, les petits numéros
        renvoient à la liste des sources, en bas de chaque fiche.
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
        <li>Il ne vise pas l'exhaustivité : deux classes à fort enjeu, pas un catalogue.</li>
      </ul>

      <p style={{ marginTop: 28 }}>
        <Link href="/classes/">Voir les fiches</Link>
      </p>
    </div>
  );
}
