// app/data/emprunt.ts

// Types possibles de prêt
export type TypePret =
  | "Crédit auto"
  | "credit_personnel"
  | "credit_equipement"
  | "leasing"
  | "regroupement"
  | "loa";

export type Periodicite = "mensuelle" | "trimestrielle" | "annuelle";
export type TypeMontant = "pourcentage" | "fixe";

export interface FraisDossier {
  type: TypeMontant;
  valeur: number; // ex: 1.0 pour 1% ou 500 pour 500 DH
}

export type BaseCalculADI = "capital_initial" | "capital_restant_du";
export interface AssuranceADI {
  baseCalcul: BaseCalculADI;
  tauxMensuel: number; // en %, ex: 0.30 => 0,30%/mois
}

export type CategorieTVA = "frais_dossier" | "commissions" | "assurance";
export interface TVA {
  taux: number;                // en %, ex: 20
  appliqueSur: CategorieTVA[]; // catégories sur lesquelles appliquer la TVA
}

export interface LoanInput {
  typePret: TypePret;
  capitalEmprunte: number;
  dureeMois: number;
  tauxNominalAnnuel: number; // %
  teg?: number;              // %
  periodiciteRemboursement: Periodicite;
  fraisDossier?: FraisDossier;
  assuranceAdi?: AssuranceADI;
  tva?: TVA;
}

// ---> NEW: Loan with reference
export interface LoanInputWithRef extends LoanInput {
  ref: string; // Référence de dossier (unique)
}

// Petites utilitaires
export const formatMAD = (n: number) =>
  n.toLocaleString("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 2 });

export const EXEMPLE_LOAN_INPUTS: LoanInputWithRef[] = [
  {
    ref: "DOS-2025-0001",
    typePret: "Crédit auto",
    capitalEmprunte: 192400,
    dureeMois: 120,
    tauxNominalAnnuel: 4.96,
    teg: 7.2,
    periodiciteRemboursement: "mensuelle",
    fraisDossier: { type: "pourcentage", valeur: 1.0 },
    assuranceAdi: { baseCalcul: "capital_initial", tauxMensuel: 0.1 },
    tva: { taux: 10, appliqueSur: ["frais_dossier", "commissions"] },
  },
  {
    ref: "DOS-2025-0002",
    typePret: "credit_personnel",
    capitalEmprunte: 60000,
    dureeMois: 48,
    tauxNominalAnnuel: 6.9,
    teg: 9.2,
    periodiciteRemboursement: "mensuelle",
    fraisDossier: { type: "fixe", valeur: 500 },
    assuranceAdi: { baseCalcul: "capital_restant_du", tauxMensuel: 0.25 },
    tva: { taux: 20, appliqueSur: ["frais_dossier"] },
  },
  {
    ref: "DOS-2025-0003",
    typePret: "credit_equipement",
    capitalEmprunte: 350000,
    dureeMois: 60,
    tauxNominalAnnuel: 5.4,
    teg: 7.1,
    periodiciteRemboursement: "trimestrielle",
    fraisDossier: { type: "pourcentage", valeur: 1.5 },
    assuranceAdi: { baseCalcul: "capital_initial", tauxMensuel: 0.15 },
    tva: { taux: 10, appliqueSur: ["commissions", "assurance"] },
  },
  {
    ref: "DOS-2025-0004",
    typePret: "leasing",
    capitalEmprunte: 240000,
    dureeMois: 36,
    tauxNominalAnnuel: 5.8,
    teg: 6.9,
    periodiciteRemboursement: "mensuelle",
    fraisDossier: { type: "pourcentage", valeur: 0.5 },
    assuranceAdi: { baseCalcul: "capital_restant_du", tauxMensuel: 0.2 },
  },
  {
    ref: "DOS-2025-0005",
    typePret: "regroupement",
    capitalEmprunte: 180000,
    dureeMois: 84,
    tauxNominalAnnuel: 7.3,
    teg: 9.0,
    periodiciteRemboursement: "mensuelle",
    fraisDossier: { type: "fixe", valeur: 1500 },
    assuranceAdi: { baseCalcul: "capital_initial", tauxMensuel: 0.35 },
    tva: { taux: 20, appliqueSur: ["frais_dossier", "commissions"] },
  },
  {
    ref: "DOS-2025-0006",
    typePret: "loa",
    capitalEmprunte: 150000,
    dureeMois: 48,
    tauxNominalAnnuel: 4.7,
    teg: 6.1,
    periodiciteRemboursement: "mensuelle",
    fraisDossier: { type: "pourcentage", valeur: 1.2 },
    assuranceAdi: { baseCalcul: "capital_restant_du", tauxMensuel: 0.18 },
  },
];
