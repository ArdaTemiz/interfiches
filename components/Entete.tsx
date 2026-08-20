"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// « Toutes les » disparaît sous 640 px pour que le menu tienne sur une ligne.
const LIENS = [
  { href: "/classes/", prefixe: "Toutes les ", label: "fiches" },
  { href: "/methode/", label: "Méthode" },
  { href: "/a-propos/", label: "À propos" },
];

export default function Entete() {
  const chemin = usePathname();

  return (
    <header className="entete">
      <div className="conteneur">
        <Link href="/" className="marque">
          <span className="marque-logo" aria-hidden="true">IF</span>
          Interfiches
        </Link>
        <nav className="nav">
          {LIENS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={chemin === l.href ? "page" : undefined}
            >
              {l.prefixe && <span className="long">{l.prefixe}</span>}
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
