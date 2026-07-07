import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Inicio from "./pages/Inicio";
import Registro from "./pages/Registro";
import Dispositivo from "./pages/Dispositivo";
import Historial from "./pages/Historial";
import Insumos from "./pages/Insumos";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Inicio />} />
          <Route path="registro" element={<Registro />} />
          <Route path="dispositivo" element={<Dispositivo />} />
          <Route path="historial" element={<Historial />} />
          <Route path="insumos" element={<Insumos />} />
        </Route>

        {/* El * significa "cualquier ruta que no coincida con las de arriba" */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;