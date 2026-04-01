import { useCallback, useEffect, useState } from "react";
import type { YanmarDiagnostics } from "../types/yanmar";
import { fetchDiagnostics } from "../services/diagnostics";

export function useEngineDiagnostics(pollMs = 1500) {
  const [data, setData] = useState<YanmarDiagnostics | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const next = await fetchDiagnostics();
      setData(next);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load diagnostics");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const id = window.setInterval(() => void refresh(), pollMs);
    return () => window.clearInterval(id);
  }, [refresh, pollMs]);

  return { data, error, loading, refresh };
}
