"use client";

import { PROFILS, useProfil } from "./Profil";

/**
 * Le choix de profil n'enlève rien : il met simplement en avant le bon volet.
 * Un pharmacien garde tout intérêt à lire ce que le dentiste va vérifier.
 */
export default function SelecteurProfil() {
  const { profil, setProfil } = useProfil();

  return (
    <div className="profils" role="group" aria-label="Votre profil">
      {PROFILS.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={profil === p.id}
          onClick={() => setProfil(profil === p.id ? null : p.id)}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
