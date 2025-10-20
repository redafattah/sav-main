"use client";

import { useMemo, useState } from "react";
// adjust the path to where your data file lives
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PRETS_ACTIFS } from "@/app/(client)/dashboard/data/pret";
import { PretActif, Row } from "@/app/(client)/dashboard/types";
import { calculerTableauRestant, formatMAD, uniqueRefs } from "./utils";
import { ResumeCreditCard } from "./resume";



// --- Page -----------------------------------------------------------------
export default function PageTableauAmortissement() {
  const [tauxAnnuel, setTauxAnnuel] = useState<string>(""); // optionnel
  const [ref, setRef] = useState<string>("");
  const [ready, setReady] = useState(false);

  const prets = PRETS_ACTIFS as PretActif[];
  const refs = useMemo(() => uniqueRefs(prets).map((p) => p.refDossier), [prets]);

  const pret = useMemo(() => prets.find((p) => p.refDossier === ref), [prets, ref]);

  const rows = useMemo(() => {
    if (!pret) return [] as Row[];
    const t = tauxAnnuel ? parseFloat(tauxAnnuel) : 0;
    return calculerTableauRestant({ restantDu: pret.restantDu, mensualite: pret.mensualite, tauxAnnuel: t });
  }, [pret, tauxAnnuel]);

  const totalInterets = useMemo(() => rows.reduce((s, r) => s + r.interets, 0), [rows]);
  const totalVerse = useMemo(() => rows.reduce((s, r) => s + r.mensualite, 0), [rows]);

  return (
    <div className="space-y-6">
      <div className="flex items-end gap-4 flex-wrap">
        <div className="w-64">
          <Label>Référence dossier</Label>
          <Select value={ref} onValueChange={(v) => setRef(v)}>
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Choisir une référence" />
            </SelectTrigger>
            <SelectContent>
              {refs.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="w-48">
          <Label>Taux annuel (%) <span className="text-muted-foreground">(optionnel)</span></Label>
          <Input
            inputMode="decimal"
            placeholder="ex: 8.5"
            value={tauxAnnuel}
            onChange={(e) => setTauxAnnuel(e.target.value)}
          />
        </div>

        <Button className="h-10" onClick={() => setReady(true)} disabled={!ref}>
          Voir le tableau d’amortissement
        </Button>
      </div>

      {ready && pret && (
        <div className="grid gap-6 lg:grid-cols-1">
          {/* Résumé */}
     <ResumeCreditCard pret={pret} tauxAnnuel={tauxAnnuel}  />
       

        </div>
      )}

      {ready && pret && (
        <Card className="p-2">
          <Table>
            <TableCaption>
              Tableau d’amortissement (reste à payer) — {pret.refDossier}
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Intérêts</TableHead>
                <TableHead className="text-right">Principal</TableHead>
                <TableHead className="text-right">Mensualité</TableHead>
                <TableHead className="text-right">Reste</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.n}>
                  <TableCell>{r.n}</TableCell>
                  <TableCell>
                    {new Intl.DateTimeFormat("fr-MA", {
                      year: "numeric",
                      month: "2-digit",
                      day: "2-digit",
                    }).format(r.date)}
                  </TableCell>
                  <TableCell className="text-right">{formatMAD(Math.round(r.interets))}</TableCell>
                  <TableCell className="text-right">{formatMAD(Math.round(r.principal))}</TableCell>
                  <TableCell className="text-right">{formatMAD(Math.round(r.mensualite))}</TableCell>
                  <TableCell className="text-right">{formatMAD(Math.round(r.restant))}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {!ready && (
        <Card className="p-6 text-sm text-muted-foreground">
          Choisissez une <span className="font-medium text-foreground">référence dossier</span> puis cliquez
          sur <span className="font-medium text-foreground">« Voir le tableau d’amortissement »</span>. Vous pouvez
          aussi renseigner un <span className="font-medium text-foreground">taux annuel</span> (facultatif). Sans taux,
          le tableau est calculé en 0% pour la démo.
        </Card>
      )}
    </div>
  );
}
