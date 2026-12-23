import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À propos",
  description: "Pourquoi Odontopharm existe et à qui le site s'adresse.",
};

export default function Page() {
  return (
    <div className="conteneur-etroit section prose">
      <h1 style={{ fontSize: 32 }}>À propos</h1>
      <p className="chapo">
        Un patient sous anticoagulant se présente pour une extraction. Trois personnes ont besoin
        de la même information, au même moment, sous trois angles différents. C'est exactement ce
        que ce site cherche à résoudre.
      </p>

      <h2>Le principe</h2>
      <p>
        Une recherche, une fiche. On tape une classe de médicaments, une molécule ou un nom
        commercial, et on obtient une synthèse en trois volets : ce que le patient doit signaler,
        ce que le chirurgien-dentiste doit vérifier, ce que le pharmacien doit contrôler au
        comptoir. Les trois volets restent visibles pour tout le monde : savoir ce que l'autre va
        vérifier fait partie du travail en commun.
      </p>

      <h2>Le parti pris</h2>
      <ul>
        <li>
          <strong>Court d'abord.</strong> La synthèse tient sur deux pages à l'impression : c'est une
          vérification de deux minutes. Le détail et les sources sont juste en dessous.
        </li>
        <li>
          <strong>Ouvert.</strong> Pas de compte, pas d'inscription, pas de mur payant. Le site est
          consultable par les professionnels comme par les patients.
        </li>
        <li>
          <strong>Sans donnée personnelle.</strong> Aucune information de santé n'est saisie,
          stockée ou transmise. Le site est une documentation, pas un dossier patient.
        </li>
        <li>
          <strong>Limité volontairement.</strong> Deux classes de médicaments à fort enjeu en
          pratique dentaire, les anticoagulants oraux et les bisphosphonates, traitées à fond
          plutôt qu'un catalogue impossible à maintenir.
        </li>
      </ul>

      <h2>Où en est le projet</h2>
      <p>
        Le site est fonctionnel : moteur de recherche, fiches, impression. Le travail restant porte
        sur le contenu — relecture, correction et validation de chaque fiche par les
        professionnels référents. C'est cette étape qui déterminera la date de mise en ligne
        publique.
      </p>

      <h2>Contribuer</h2>
      <p>
        Les remarques de terrain sont les bienvenues, en particulier sur ce qui manque, ce qui est
        formulé de façon ambiguë, ou ce qui ne correspond pas à la pratique réelle au fauteuil et
        au comptoir.
      </p>

      <p style={{ marginTop: 28 }}>
        <Link href="/methode/">Comment les fiches sont construites</Link>
      </p>
    </div>
  );
}
