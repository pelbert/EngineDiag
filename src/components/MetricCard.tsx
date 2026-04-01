interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  hint?: string;
  accent?: "default" | "ok" | "warn" | "alarm";
}

const accentClass: Record<NonNullable<MetricCardProps["accent"]>, string> = {
  default: "text-slate-100",
  ok: "text-accent-ok",
  warn: "text-accent-warn",
  alarm: "text-accent-alarm",
};

export function MetricCard({ label, value, unit, hint, accent = "default" }: MetricCardProps) {
  return (
    <div className="rounded-xl border border-panel-border bg-panel-raised/80 px-4 py-3 shadow-lg shadow-black/20">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
      <p className={`mt-1 font-mono text-2xl font-semibold tabular-nums ${accentClass[accent]}`}>
        {value}
        {unit ? <span className="ml-1 text-lg text-slate-400">{unit}</span> : null}
      </p>
      {hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
    </div>
  );
}
