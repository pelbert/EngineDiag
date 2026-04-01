import { Dashboard } from "./components/Dashboard";
import { useEngineDiagnostics } from "./hooks/useEngineDiagnostics";

export default function App() {
  const { data, error, loading } = useEngineDiagnostics(1500);

  if (loading && !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-panel text-slate-300">
        <p className="font-mono text-sm animate-pulse">Connecting to engine data…</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-panel px-4 text-center">
        <p className="text-accent-alarm">{error ?? "No data"}</p>
        <p className="max-w-md text-sm text-slate-500">
          With <code className="font-mono text-slate-400">VITE_DIAGNOSTICS_API</code>, the app
          expects <code className="font-mono">GET /diagnostics</code> returning JSON. Without it,
          mock Yanmar-style data is used.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-panel bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-panel to-panel text-slate-200">
      <Dashboard data={data} />
    </div>
  );
}
