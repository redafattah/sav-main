export type StatutDemande =
  | "En cours de traitement"
  | "Scoring en cours"
  | "Documents manquants"
  | "Accepté"
  | "Refusé";

  export type Demande = {
    id: string;
    refDossier: string;
    typeCredit: "Crédit auto" | "Crédit personnel" | "Crédit LOA" | "Leasing";
    montantDemande: number;
    dureeMois: number;
    echeanceMensuelleEstimee: number;
    statut: StatutDemande;
    derniereMaj: string; // ISO
  
    // ✅ new optional fields
    apport?: number;           // apport personnel
    taegIndicatif?: number;    // taux indicatif
  };
  
  export type Operation = {
    key: string;
    label: string;
    href: string;
    description: string;
    Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    badge?: string;
  };
  
 export type Statut =
  | "En cours de traitement"
  | "Scoring en cours"
  | "Documents manquants"
  | "Accepté"
  | "Refusé";

  export  type Row = {
    n: number;
    date: Date;
    interets: number;
    principal: number;
    mensualite: number;
    restant: number;
  };



export type PretActif = {
  id: string;
  refDossier: string;
  typeCredit: "Crédit auto" | "Crédit personnel" | "Crédit LOA" | "Leasing";
  montant: number;
  dureeMois: number;
  mensualite: number;
  dejaPaye: number;
  restantDu: number;
  derniereMaj: string; // ISO
  statut: string,
};

export type KpiItem = {
    icon: React.ReactNode;
    label: string;
    value: React.ReactNode;
    href: string;
    hint?: string;
  };
  const kpis: KpiItem[] = [/* ...as above... */];
  
