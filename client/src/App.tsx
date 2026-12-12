import { Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Inicio from "./pages/Inicio";
import Diagnostico from "./pages/Diagnostico";
import Proximamente from "./pages/Proximamente";

export default function App() {
  return (
    <div className="flex h-full">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/escenarios" element={<Proximamente titulo="Escenarios" fase={2} />} />
          <Route path="/libre" element={<Proximamente titulo="Modo libre" fase={6} />} />
          <Route path="/errores" element={<Proximamente titulo="Mis errores" fase={4} />} />
          <Route path="/repaso" element={<Proximamente titulo="Repaso" fase={5} />} />
          <Route path="/diagnostico" element={<Diagnostico />} />
        </Routes>
      </main>
    </div>
  );
}
