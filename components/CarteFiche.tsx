import Link from "next/link";
import type { Fiche } from "@/content/types";

export default function CarteFiche({
  fiche,
  masquerCategorie = false,
}: {
  fiche: Fiche;
  /** Inutile quand les cartes sont déjà regroupées par catégorie. */
  masquerCategorie?: boolean;
}) {
  const molecules = fiche.molecules
    .slice(0, 3)
    .map((m) => m.dci)
    .join(", ");
  const reste = fiche.molecules.length - 3;

  return (
    <Link href={`/fiche/${fiche.slug}/`} className="carte">
      {!masquerCategorie && <span className="categorie">{fiche.categorie}</span>}
      <h3>{fiche.titre}</h3>
      <span className={`badge risque-${fiche.risque}`} style={{ alignSelf: "flex-start" }}>
        {fiche.risqueLabel}
      </span>
      <span className="molecules">
        {molecules}
        {reste > 0 ? `, +${reste} autre${reste > 1 ? "s" : ""}` : ""}
      </span>
    </Link>
  );
}
