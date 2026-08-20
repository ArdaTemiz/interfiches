import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, hébergeur, avertissement médical et données personnelles.",
};

const AREMPLIR = { color: "var(--ambre)", background: "var(--ambre-fond)", padding: "1px 7px", borderRadius: 4, fontSize: 13.5, fontWeight: 600 };

export default function Page() {
  return (
    <div className="conteneur-etroit section prose">
      <h1 style={{ fontSize: 32 }}>Mentions légales</h1>
      <p className="chapo">
        Les éléments ci-dessous doivent être complétés avant toute mise en ligne publique.
      </p>

      <h2>Éditeur du site</h2>
      <p>
        <span style={AREMPLIR}>À compléter</span> — nom ou raison sociale, statut, adresse, adresse
        de courriel de contact, et le cas échéant numéro d'inscription à l'ordre professionnel.
      </p>

      <h2>Directeur de la publication</h2>
      <p>
        <span style={AREMPLIR}>À compléter</span> — nom et qualité.
      </p>

      <h2>Hébergeur</h2>
      <p>
        <span style={AREMPLIR}>À compléter</span> — dénomination et adresse de l'hébergeur.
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
        <span style={AREMPLIR}>À compléter</span> — conditions de réutilisation des fiches et
        licence retenue.
      </p>
    </div>
  );
}
