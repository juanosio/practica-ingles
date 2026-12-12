import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Inicio", icon: "⌂" },
  { to: "/escenarios", label: "Escenarios", icon: "◆" },
  { to: "/libre", label: "Modo libre", icon: "✎" },
  { to: "/errores", label: "Mis errores", icon: "▲" },
  { to: "/repaso", label: "Repaso", icon: "↻" },
];

export default function Sidebar() {
  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-line bg-surface">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="grid size-8 place-items-center rounded-full bg-accent text-sm font-bold text-white">H</div>
        <div>
          <div className="text-sm font-semibold">Habla local</div>
          <div className="text-xs text-muted">inglés escrito</div>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 px-3">
        {items.map((it) => (
          <SideLink key={it.to} {...it} />
        ))}
      </nav>

      <div className="border-t border-line px-3 py-3">
        <SideLink to="/diagnostico" label="Diagnóstico" icon="⚙" />
      </div>
    </aside>
  );
}

function SideLink({ to, label, icon }: { to: string; label: string; icon: string }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
          isActive ? "bg-surface-2 text-ink" : "text-muted hover:bg-surface-2/60 hover:text-ink"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span className={`w-4 text-center ${isActive ? "text-accent" : ""}`}>{icon}</span>
          {label}
        </>
      )}
    </NavLink>
  );
}
