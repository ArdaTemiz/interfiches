import type { Metadata } from "next";
import { fiches } from "@/content/fiches";
import CarteFiche from "@/components/CarteFiche";

export const metadata: Metadata = {
  title: "Les fiches",
  description: "Les classes de médicaments couvertes par Odontopharm.",
};

export default function Page() {
  return (
    <div className="conteneur section">
      <div className="section-entete">
        <div>
          <h1 style={{ fontSize: 30, marginBottom: 6 }}>Les fiches</h1>
          <p>Deux classes de médicaments, choisies pour leur enjeu en pratique dentaire.</p>
        </div>
      </div>

      <div className="grille">
        {fiches.map((f) => (
          <CarteFiche key={f.slug} fiche={f} />
        ))}
      </div>
    </div>
  );
}
