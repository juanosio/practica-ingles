import { Link } from "react-router-dom";

export default function Inicio() {
  return (
    <div className="mx-auto max-w-4xl px-8 py-10">
      <h1 className="text-2xl font-semibold">Hola 👋</h1>
      <p className="mt-1 text-muted">Diez minutos al día escribiendo, y tus errores se vuelven tu plan de estudio.</p>

      <div className="mt-8 grid grid-cols-3 gap-4">
        <Stat label="Tarjetas para hoy" value="—" hint="llega en la fase 5" />
        <Stat label="Racha" value="—" hint="días seguidos" />
        <Stat label="Tu error nº 1" value="—" hint="llega en la fase 4" />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <BigButton to="/escenarios" title="Escenarios" desc="Conversaciones guiadas con objetivos: hotel, restaurante, entrevista…" />
        <BigButton to="/libre" title="Modo libre" desc="Charla abierta con Alex, un amigo nativo, sobre lo que quieras." />
      </div>
    </div>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="text-xs font-medium tracking-wide text-muted uppercase">{label}</div>
      <div className="mt-2 text-3xl font-semibold">{value}</div>
      <div className="mt-1 text-xs text-muted">{hint}</div>
    </div>
  );
}

function BigButton({ to, title, desc }: { to: string; title: string; desc: string }) {
  return (
    <Link
      to={to}
      className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/60"
    >
      <div className="flex items-center justify-between">
        <span className="text-lg font-semibold">{title}</span>
        <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
      </div>
      <p className="mt-2 text-sm text-muted">{desc}</p>
    </Link>
  );
}
