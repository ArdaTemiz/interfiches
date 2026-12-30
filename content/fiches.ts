import { anticoagulants } from "./anticoagulants";
import { bisphosphonates } from "./bisphosphonates";
import type { Fiche } from "./types";

/**
 * Les fiches du site, dans l'ordre d'affichage. Une fiche = un fichier.
 *
 * Une fiche dont le `statut` vaut "brouillon" est signalée comme non validée.
 *
 * Le site se limite volontairement à ces deux classes. Les huit autres brouillons
 * d'origine restent dans l'historique git (commit 5dcce5d).
 */
export const fiches: Fiche[] = [anticoagulants, bisphosphonates];

export const ficheBySlug = (slug: string) => fiches.find((f) => f.slug === slug);
