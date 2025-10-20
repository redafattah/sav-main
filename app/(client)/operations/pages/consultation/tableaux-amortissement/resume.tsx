import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Wallet } from "lucide-react";
import { formatMAD } from "./utils";
import Link from "next/link";
// import Link from "next/link" // (optional) if you add a footer action

export function ResumeCreditCard({
  pret,
  tauxAnnuel,
}: {
  pret: {
    id: string;
    typeCredit: string;
    montant: number;
    dejaPaye: number;
    restantDu: number;
    mensualite: number;
  };
  tauxAnnuel?: string;
}) {
  const pct = Math.min(
    100,
    Math.max(0, Math.round((pret.dejaPaye / Math.max(pret.montant, 1)) * 100))
  );

  return (
    <Card className="p-4 lg:col-span-1 rounded-2xl border border-border/50 bg-card/80 backdrop-blur">
      <CardHeader className="p-0 ">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Wallet className="size-4" />
            Résumé du crédit
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            {pret.typeCredit}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-0 space-y-3">
        {/* KPI highlight */}
        <div className="flex items-end justify-between">
          <div className="text-sm text-muted-foreground">Restant dû</div>
          <div className="text-xl font-semibold">{formatMAD(pret.restantDu)}</div>
        </div>

        <Separator />

        {/* Details */}
        <dl className="grid grid-cols-2 gap-2 text-sm">
          <dt className="text-muted-foreground">Montant initial</dt>
          <dd className="text-right font-medium">{formatMAD(pret.montant)}</dd>

          <dt className="text-muted-foreground">Déjà payé</dt>
          <dd className="text-right font-medium">{formatMAD(pret.dejaPaye)}</dd>

          <dt className="text-muted-foreground">Mensualité</dt>
          <dd className="text-right font-medium">{formatMAD(pret.mensualite)}</dd>

          <dt className="text-muted-foreground">Taux annuel</dt>
          <dd className="text-right font-medium">
            {tauxAnnuel ? `${tauxAnnuel}%` : "– (0% démo)"}
          </dd>
        </dl>

        {/* Progress */}
        <div className="space-y-1 pt-1" aria-label="Progression du remboursement">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Progression</span>
            <span>{pct}%</span>
          </div>
          <Progress value={pct} className="h-2" />
        </div>
      </CardContent>

 
      <CardFooter className="p-0 pt-3">
        <Link href={`/mes-prets/${pret.id}`} className="text-xs font-medium underline underline-offset-4">
          Voir l’échéancier
        </Link>
      </CardFooter>
 
    </Card>
  );
}
