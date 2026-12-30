import type { Metadata } from "next";
import Link from "next/link";
import Entete from "@/components/Entete";
import { ProfilProvider } from "@/components/Profil";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Odontopharm — médicaments et soins dentaires",
    template: "%s — Odontopharm",
  },
  description:
    "Anticoagulants, bisphosphonates et soins dentaires : ce que le patient, le chirurgien-dentiste et le pharmacien doivent vérifier avant un soin dentaire.",
  // Site absent des moteurs de recherche : à retirer quand les mentions légales seront complètes.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <ProfilProvider>
          <Entete />
          <main>{children}</main>

          <footer className="pied">
            <div className="conteneur colonnes">
              <div className="mention">
                <p style={{ margin: "0 0 8px", fontWeight: 650, color: "var(--texte-doux)" }}>
                  Odontopharm
                </p>
                <p style={{ margin: 0 }}>
                  Information générale à destination des patients et des professionnels de santé.
                  Ce site ne remplace pas une consultation ni un avis médical individuel. En cas
                  d'urgence, appelez le 15.
                </p>
              </div>
              <nav>
                <Link href="/classes/">Les fiches</Link>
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
