import type { Metadata } from "next";
import Link from "next/link";
import Entete from "@/components/Entete";
import { ProfilProvider } from "@/components/Profil";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Interfiches — médicaments et soins dentaires",
    template: "%s — Interfiches",
  },
  description:
    "Fiches synthétiques par classe de médicaments : ce que le patient, le chirurgien-dentiste et le pharmacien doivent vérifier avant un soin dentaire.",
  // Tant que les fiches ne sont pas validées, le site ne doit pas être référencé.
  // À retirer au moment de la mise en ligne publique.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <ProfilProvider>
          <div className="bandeau-brouillon" role="status">
            <div className="conteneur">
              <span aria-hidden="true">⚠️</span>
              <span>
                <strong>Version de travail.</strong> Fiches non validées, en cours de relecture —
                à ne pas utiliser pour une décision de soin.{" "}
                <Link href="/methode/" style={{ color: "inherit", textDecoration: "underline" }}>
                  En savoir plus
                </Link>
              </span>
            </div>
          </div>

          <Entete />
          <main>{children}</main>

          <footer className="pied">
            <div className="conteneur colonnes">
              <div className="mention">
                <p style={{ margin: "0 0 8px", fontWeight: 650, color: "var(--texte-doux)" }}>
                  Interfiches <span style={{ fontWeight: 400 }}>— nom provisoire</span>
                </p>
                <p style={{ margin: 0 }}>
                  Information générale à destination des patients et des professionnels de santé.
                  Ce site ne remplace pas une consultation ni un avis médical individuel. En cas
                  d'urgence, appelez le 15.
                </p>
              </div>
              <nav>
                <Link href="/classes/">Toutes les fiches</Link>
                <Link href="/methode/">Méthode et sources</Link>
                <Link href="/a-propos/">À propos</Link>
                <Link href="/mentions-legales/">Mentions légales</Link>
              </nav>
            </div>
          </footer>
        </ProfilProvider>
      </body>
    </html>
  );
}
