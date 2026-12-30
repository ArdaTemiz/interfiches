import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, hébergeur, avertissement médical et données personnelles.",
};

// Renseigné dans les réglages Vercel du projet, pour ne pas figurer dans le dépôt public.
const CONTACT = process.env.CONTACT_EMAIL;

export default function Page() {
  return (
    <div className="conteneur-etroit section prose">
      <h1 style={{ fontSize: 32 }}>Mentions légales</h1>
      <p className="chapo">
        Qui publie ce site, où il est hébergé, et ce qu'il ne remplace pas.
      </p>

      <h2>Éditeur du site</h2>
      <p>
        Ce site est édité à titre non professionnel par un particulier, qui a choisi de ne pas
        afficher son identité, comme la loi le permet.
      </p>
      <p>
        Contact : {CONTACT ? <a href={`mailto:${CONTACT}`}>{CONTACT}</a> : "adresse à venir"}.
      </p>

      <h2>Hébergeur</h2>
      <p>
        Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis —{" "}
        <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>.
      </p>

      <h2>Avertissement médical</h2>
      <p>
        Les informations publiées sur ce site sont des synthèses à visée informative, destinées aux
        patients et aux professionnels de santé. Elles ne constituent ni une consultation, ni une
        prescription, ni un avis médical individuel, et ne remplacent en aucun cas l'examen
        clinique, le résumé des caractéristiques du produit ou l'avis du prescripteur.
      </p>
      <p>
        Aucune décision d'arrêt, de modification ou d'instauration d'un traitement ne doit être
        prise sur la base de ce site. En cas d'urgence, appelez le 15.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Ce site ne collecte aucune donnée personnelle et ne recueille aucune donnée de santé. Il
        n'y a ni compte utilisateur, ni formulaire de saisie, ni transmission d'information à un
        tiers. La préférence de profil (patient, chirurgien-dentiste ou pharmacien) est conservée
        localement dans le navigateur du visiteur, n'est jamais transmise et peut être supprimée en
        vidant les données du site.
      </p>
      <p>
        Aucun cookie de mesure d'audience ou de publicité n'est déposé. Si une mesure d'audience
        est ajoutée ultérieurement, une solution sans cookie et sans donnée personnelle sera
        retenue.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les fiches peuvent être imprimées et partagées telles quelles, avec leur date et leurs
        sources. Pour toute autre réutilisation, écrivez à l'adresse de contact ci-dessus.
      </p>
    </div>
  );
}
