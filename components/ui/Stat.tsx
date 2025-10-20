export function Stat({
    label,
    value,
  }: {
    label: string;
    value: React.ReactNode;
  }) {
    return (
      <div className="flex flex-col">
        <div className="text-[11px] leading-none text-muted-foreground">{label}</div>
        <div className="mt-1 font-medium">{value}</div>
      </div>
    );
  }
  