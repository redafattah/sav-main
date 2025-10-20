import { Demande, PretActif } from "../types";


/** Filter demandes en cours */
export function getDemandesEnCours(demandes: Demande[]) {
  return demandes.filter((d) =>
    ["En cours de traitement", "Scoring en cours", "Documents manquants"].includes(d.statut)
  );
}

/** Filter demandes with missing documents */
export function getActionsRequises(demandes: Demande[]) {
  return demandes.filter((d) => d.statut === "Documents manquants");
}

/** Calculate total restant dû */
export function getMontantRestantTotal(prets: PretActif[]) {
  return prets.reduce((acc, p) => acc + p.restantDu, 0);
}
export function mad(n: number) {
    return n.toLocaleString("fr-MA", {
      style: "currency",
      currency: "MAD",
      maximumFractionDigits: 0,
    });
  }
  
export function progressPercent(total: number, paid: number) {
    const pct = Math.round((paid / Math.max(total, 1)) * 100);
    return Math.min(100, Math.max(0, pct));
  }
    

export function formatDate(d: string) {
  return new Date(d).toLocaleDateString("fr-MA", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

export function progress(p: PretActif) {
  const total = Math.max(p.montant, 1); // guard divide-by-zero
  const done = Math.max(0, p.dejaPaye);
  const pct = Math.round((Math.min(done, total) / total) * 100);
  return Math.min(100, Math.max(0, pct));
}