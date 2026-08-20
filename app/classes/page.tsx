import type { Metadata } from "next";
import { fiches } from "@/content/fiches";
import CarteFiche from "@/components/CarteFiche";

export const metadata: Metadata = {
  title: "Toutes les fiches",
  description: "Les classes de médicaments couvertes par Interfiches, par catégorie.",
};

export default function Page() {
  const categories = Array.from(new Set(fiches.map((f) => f.categorie)));

  return (
    <div className="conteneur section">
      <div className="section-entete">
        <div>
          <h1 style={{ fontSize: 30, marginBottom: 6 }}>Toutes les fiches</h1>
          <p>
            {fiches.length} classes de médicaments, choisies pour leur enjeu en pratique dentaire.
          </p>
        </div>
      </div>

      {categories.map((cat) => (
        <section key={cat} style={{ marginTop: 32 }}>
          <div className="section-entete">
            <h2 style={{ fontSize: 17 }}>{cat}</h2>
          </div>
          <div className="grille">
            {fiches
              .filter((f) => f.categorie === cat)
              .map((f) => (
                <CarteFiche key={f.slug} fiche={f} masquerCategorie />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
