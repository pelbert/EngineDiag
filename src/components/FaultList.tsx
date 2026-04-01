import type { EngineFault } from "../types/yanmar";

const severityStyles: Record<EngineFault["severity"], string> = {
  info: "border-slate-600 bg-slate-900/50 text-slate-300",
  warning: "border-accent-warn/50 bg-amber-950/30 text-amber-100",
  alarm: "border-accent-alarm/60 bg-red-950/40 text-red-100",
};

export function FaultList({ faults }: { faults: EngineFault[] }) {
  if (faults.length === 0) {
    return (
      <div className="rounded-xl border border-panel-border bg-panel-raised/50 px-4 py-6 text-center text-sm text-slate-500">
        No active diagnostic messages
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {faults.map((f) => (
        <li
          key={f.id}
          className={`rounded-lg border px-3 py-2 text-sm ${severityStyles[f.severity]}`}
        >
          <span className="font-mono font-semibold text-slate-400">{f.code}</span>
          <span className="mx-2 text-slate-600">·</span>
          {f.message}
        </li>
      ))}
    </ul>
  );
}
