import Link from "next/link";

export default function NotFound() {
  return (
    <div className="conteneur-etroit section prose" style={{ textAlign: "center" }}>
      <h1 style={{ fontSize: 32 }}>Fiche introuvable</h1>
      <p className="chapo">
        Cette page n'existe pas ou la fiche n'a pas encore été rédigée.
      </p>
      <p>
        <Link href="/">Revenir à la recherche</Link> · <Link href="/classes/">Voir toutes les fiches</Link>
      </p>
    </div>
  );
}
