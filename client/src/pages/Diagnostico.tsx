import { useEffect, useState } from "react";

type Health = { ok: boolean; hasApiKey: boolean; models: { haiku: string; jev: string } };
type TestResult = {
  ok: boolean;
  model?: string;
  ms?: number;
  text?: string;
  error?: string;
  usage?: { prompt_tokens?: number; completion_tokens?: number };
  raw?: unknown;
};

export default function Diagnostico() {
  const [health, setHealth] = useState<Health | null>(null);
  const [serverDown, setServerDown] = useState(false);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then(setHealth)
      .catch(() => setServerDown(true));
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-8 py-10">
      <h1 className="text-2xl font-semibold">Diagnóstico</h1>
      <p className="mt-1 text-muted">Comprueba que el servidor local y OpenRouter responden.</p>

      <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <Row label="Servidor local" ok={serverDown ? false : health ? true : null} detail={serverDown ? "no responde en :8787" : "localhost:8787"} />
        <Row
          label="Clave de OpenRouter"
          ok={health ? health.hasApiKey : null}
          detail={health && !health.hasApiKey ? "copia .env.example como .env y pon tu clave" : "en .env"}
        />
      </div>

      <div className="mt-6 grid gap-4">
        <TestCard name="Haiku" model={health?.models.haiku} endpoint="/api/test/haiku" />
        <TestCard name="Jev" model={health?.models.jev} endpoint="/api/test/jev" showRaw />
      </div>
    </div>
  );
}

function Row({ label, ok, detail }: { label: string; ok: boolean | null; detail: string }) {
  const color = ok === null ? "bg-muted" : ok ? "bg-good" : "bg-bad";
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-3">
        <span className={`size-2 rounded-full ${color}`} />
        <span className="text-sm">{label}</span>
      </div>
      <span className="font-mono text-xs text-muted">{detail}</span>
    </div>
  );
}

function TestCard({ name, model, endpoint, showRaw }: { name: string; model?: string; endpoint: string; showRaw?: boolean }) {
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState<TestResult | null>(null);

  async function run() {
    setLoading(true);
    setRes(null);
    try {
      const r = await fetch(endpoint, { method: "POST" });
      setRes(await r.json());
    } catch (e) {
      setRes({ ok: false, error: String(e) });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-semibold">{name}</div>
          <div className="font-mono text-xs text-muted">{model ?? "…"}</div>
        </div>
        <button
          onClick={run}
          disabled={loading}
          className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Probando…" : "Probar"}
        </button>
      </div>

      {res && (
        <div className="mt-4 rounded-xl bg-bg p-4">
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className={res.ok ? "text-good" : "text-bad"}>{res.ok ? "ok" : "error"}</span>
            {res.ms !== undefined && <span className="rounded-full bg-accent/15 px-2 py-0.5 text-accent">{res.ms} ms</span>}
            {res.usage && (
              <span className="text-muted">
                {res.usage.prompt_tokens} in · {res.usage.completion_tokens} out
              </span>
            )}
          </div>
          <p className="mt-2 text-sm">{res.ok ? res.text : res.error}</p>
          {showRaw && res.raw !== undefined && (
            <details className="mt-3">
              <summary className="cursor-pointer text-xs text-muted">respuesta cruda</summary>
              <pre className="mt-2 max-h-64 overflow-auto font-mono text-[11px] text-muted">{JSON.stringify(res.raw, null, 2)}</pre>
            </details>
          )}
        </div>
      )}
    </div>
  );
}
