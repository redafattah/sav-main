import { PretActif } from "../types";

export const PRETS_ACTIFS: PretActif[] = [
    {
      id: "pa_001",
      refDossier: "SOFAC-25-30012",
      typeCredit: "Crédit auto",
      montant: 165000,
      dureeMois: 60,
      mensualite: 3100,
      dejaPaye: 93000,
      restantDu: 72000,
      derniereMaj: "2025-08-21",
      statut:'Active',

    },
    {
      id: "pa_002",
      refDossier: "SOFAC-25-30045",
      typeCredit: "Crédit personnel",
      montant: 40000,
      dureeMois: 24,
      mensualite: 1850,
      dejaPaye: 22200,
      restantDu: 17800,
      derniereMaj: "2025-08-18",
      statut:"Active",

    },
    {
      id: "pa_003",
      refDossier: "SOFAC-25-30099",
      typeCredit: "Crédit personnel",
      montant: 40000,
      dureeMois: 24,
      mensualite: 1850,
      dejaPaye: 2200,
      restantDu: 17800,
      derniereMaj: "2025-08-18",
      statut:'active',

    },
    {
      id: "pa_004",
      refDossier: "SOFAC-25-30042",
      typeCredit: "Crédit auto",
      montant: 192400,
      dureeMois: 120,
      mensualite: 2037,
      dejaPaye: 0,
      restantDu: 0,
      derniereMaj: "2025-08-18",
      statut:'active',

    },
  ];