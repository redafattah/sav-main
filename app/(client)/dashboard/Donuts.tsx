"use client";

import { useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Label,
} from "recharts";

export type Demande = {
  id: string;
  refDossier: string;
  typeCredit: string;
  montantDemande: number;
  dureeMois: number;
  echeanceMensuelleEstimee: number;
  statut: string;
  derniereMaj: string;
};

const STATUS_COLORS: Record<string, string> = {
  "En cours de traitement": "#F59E0B", // amber-500
  "Scoring en cours": "#14B8A6",       // teal-500
  "Documents manquants": "#F43F5E",    // rose-500
  default: "#64748B",                  // slate-500
};

export function DemandesStatusDonut({ demandes }: { demandes: Demande[] }) {
  const { data, total } = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const d of demandes) counts[d.statut] = (counts[d.statut] ?? 0) + 1;

    const data = Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      color: STATUS_COLORS[name] ?? STATUS_COLORS.default,
    }));
    return { data, total: demandes.length };
  }, [demandes]);

  return (
    <div className="rounded-xl shadow-xl border h-full  bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium">Répartition par statut "Demandes"</h3>
        <span className="text-xs text-muted-foreground">Total : {total}</span>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius="60%"
              outerRadius="90%"
              stroke="transparent"
              isAnimationActive={true}
            >
              {data.map((e, i) => (
                <Cell key={i} fill={e.color} />
              ))}

              {/* Center total */}
              <Label
                position="center"
                content={({ viewBox }) => {
                  const { cx, cy } = viewBox as any;
                  return (
                    <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
                      <tspan fontSize="22" fontWeight="600" fill="#0F172A">
                     
                      </tspan>
                      <tspan x={cx} dy="1.2em" fontSize="11" fill="#64748B">
                       
                      </tspan>
                    </text>
                  );
                }}
              />
            </Pie>
            <Tooltip
              formatter={(v, n) => [v as number, n as string]}
              wrapperStyle={{ outline: "none" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <ul className="mt-3 grid grid-cols-3 gap-2 text-xs">
        {data.map((d) => (
          <li key={d.name} className="flex items-center gap-2">
            <span
              className="inline-block size-2.5 rounded-full"
              style={{ backgroundColor: d.color }}
            />
            <span className="truncate">{d.name}</span>
            <span className="ml-auto font-medium">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
