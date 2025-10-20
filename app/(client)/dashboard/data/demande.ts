import { Demande } from "../types";

export const DEMANDES: Demande[] = [
    {
      id: "enc_1",
      refDossier: "SOFAC-25-00110",
      typeCredit: "Crédit auto",
      montantDemande: 130000,
      dureeMois: 60,
      echeanceMensuelleEstimee: 2600,
      statut: "En cours de traitement",
      derniereMaj: "2025-08-21",
      apport: 30000,         // ✅ new
      taegIndicatif: 4.9,    // ✅ new
    },
    {
      id: "enc_2",
      refDossier: "SOFAC-25-00134",
      typeCredit: "Crédit personnel",
      montantDemande: 70000,
      dureeMois: 48,
      echeanceMensuelleEstimee: 1950,
      statut: "Scoring en cours",
      derniereMaj: "2025-08-19",
      taegIndicatif: 6.2,    // ✅ only TAEG
    },
    {
      id: "doc_1",
      refDossier: "SOFAC-25-00152",
      typeCredit: "Crédit personnel",
      montantDemande: 210000,
      dureeMois: 48,
      echeanceMensuelleEstimee: 4800,
      statut: "Documents manquants",
      derniereMaj: "2025-08-18",
      apport: 50000,         // ✅ only apport
    },
  ];