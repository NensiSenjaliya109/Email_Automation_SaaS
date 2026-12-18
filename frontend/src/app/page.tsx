"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchHealth, HealthResponse } from "@/lib/api";

export default function Home() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const checkConnection = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchHealth();
      setHealth(data);
    } catch (err) {
      setHealth(null);
      setError(
        err instanceof Error ? err.message : "Failed to reach backend API"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void checkConnection();
  }, [checkConnection]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
          Phase 2 • Walking Skeleton
        </p>
        <h1 className="mt-2 text-2xl font-bold text-white">
          AI Email Automation SaaS
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Verifying end-to-end communication between Next.js, FastAPI, and
          PostgreSQL.
        </p>

        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/60 p-5">
          {loading && (
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-amber-400" />
              Checking backend and database connection...
            </div>
          )}

          {!loading && error && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-rose-400">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                Connection Failed
              </div>
              <p className="text-xs text-slate-400">{error}</p>
              <p className="text-xs text-slate-500">
                Make sure Docker Compose is running:{" "}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">
                  docker compose up -d
                </code>
              </p>
            </div>
          )}

          {!loading && health && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Backend &amp; Database Connected
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                <div className="rounded-lg bg-slate-900 p-2.5 border border-slate-800">
                  <span className="block text-slate-500">Service</span>
                  <span className="font-medium">{health.service}</span>
                </div>
                <div className="rounded-lg bg-slate-900 p-2.5 border border-slate-800">
                  <span className="block text-slate-500">Database</span>
                  <span className="font-medium capitalize">
                    {health.database}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => void checkConnection()}
          disabled={loading}
          className="mt-6 w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Checking..." : "Re-check Connection"}
        </button>
      </div>
    </main>
  );
}
