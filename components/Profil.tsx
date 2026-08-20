"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ProfilId } from "@/content/types";

export const PROFILS: { id: ProfilId; label: string }[] = [
  { id: "patient", label: "Patient" },
  { id: "dentiste", label: "Chirurgien-dentiste" },
  { id: "pharmacien", label: "Pharmacien" },
];

const CLE = "interfiches.profil";

type Ctx = { profil: ProfilId | null; setProfil: (p: ProfilId | null) => void };
const ProfilContext = createContext<Ctx>({ profil: null, setProfil: () => {} });

export function ProfilProvider({ children }: { children: React.ReactNode }) {
  const [profil, setProfilEtat] = useState<ProfilId | null>(null);

  // Lecture après montage : le rendu serveur ne connaît pas le localStorage.
  useEffect(() => {
    const stocke = window.localStorage.getItem(CLE);
    if (stocke === "patient" || stocke === "dentiste" || stocke === "pharmacien") {
      setProfilEtat(stocke);
    }
  }, []);

  const setProfil = (p: ProfilId | null) => {
    setProfilEtat(p);
    if (p) window.localStorage.setItem(CLE, p);
    else window.localStorage.removeItem(CLE);
  };

  return <ProfilContext.Provider value={{ profil, setProfil }}>{children}</ProfilContext.Provider>;
}

export const useProfil = () => useContext(ProfilContext);
