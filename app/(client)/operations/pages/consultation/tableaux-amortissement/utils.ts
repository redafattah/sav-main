import { PretActif, Row } from "@/app/(client)/dashboard/types";

// --- Utilitaires -----------------------------------------------------------
export function formatMAD(n: number) {
    return new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(n);
  }
  
export function nextMonths(count: number, start = new Date()) {
    const d = new Date(start);
    d.setHours(0, 0, 0, 0);
    return Array.from({ length: count }, (_, i) => {
      const di = new Date(d);
      di.setMonth(d.getMonth() + i + 1); // première échéance = mois prochain
      return di;
    });
  }
  

  
 export  function calculerTableauRestant(opts: {
    restantDu: number;
    mensualite: number;
    tauxAnnuel?: number; // en % (optionnel). Si non fourni => 0% pour démo
    maxMois?: number; // garde-fou
  }) {
    const { restantDu, mensualite, tauxAnnuel = 0, maxMois = 600 } = opts;
    const r = tauxAnnuel > 0 ? tauxAnnuel / 12 / 100 : 0;
  
    const rows: Row[] = [];
    let solde = Math.max(0, Math.round(restantDu));
    let i = 0;
  
    while (solde > 0 && i < maxMois) {
      i++;
      const interets = r > 0 ? solde * r : 0;
      let principal = mensualite - interets;
  
      // Si la mensualité ne couvre pas les intérêts (cas pathologique)
      if (r > 0 && principal <= 0) {
        // on force une sortie propre
        rows.push({ n: i, date: new Date(), interets, principal: 0, mensualite, restant: solde });
        break;
      }
  
      // Dernière échéance si la mensualité dépasse le solde restant
      if (principal > solde) {
        principal = solde;
      }
  
      const paiement = principal + interets;
      solde = Math.max(0, solde - principal);
  
      rows.push({ n: i, date: new Date(), interets, principal, mensualite: paiement, restant: solde });
    }
  
    // Injecter des dates mensuelles à partir du mois prochain
    const dates = nextMonths(rows.length);
    return rows.map((row, idx) => ({ ...row, date: dates[idx] }));
  }
  
  export function uniqueRefs(list: PretActif[]) {
    const seen = new Set<string>();
    return list.filter((p) => {
      if (seen.has(p.refDossier)) return false;
      seen.add(p.refDossier);
      return true;
    });
  }
  