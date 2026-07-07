import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Home, ClipboardList, Monitor, Clock, Package } from "lucide-react";
import "./Sidebar.css";

function Sidebar() {
  const [expandido, setExpandido] = useState(false);

  return (
    <aside
      className={`sidebar ${expandido ? "sidebar-abierto" : ""}`}
      onMouseEnter={() => setExpandido(true)}
      onMouseLeave={() => setExpandido(false)}
    >
      <nav>
        <ul className="sidebar-list">
          <li>
            <NavLink to="/" className="sidebar-link">
              <Home size={20} className="sidebar-icono" />
              {expandido && <span className="sidebar-texto">Inicio</span>}
            </NavLink>
          </li>
          <li>
            <NavLink to="/registro" className="sidebar-link">
              <ClipboardList size={20} className="sidebar-icono" />
              {expandido && <span className="sidebar-texto">Registro</span>}
            </NavLink>
          </li>
          <li>
            <NavLink to="/dispositivo" className="sidebar-link">
              <Monitor size={20} className="sidebar-icono" />
              {expandido && <span className="sidebar-texto">Dispositivo</span>}
            </NavLink>
          </li>
          <li>
            <NavLink to="/historial" className="sidebar-link">
              <Clock size={20} className="sidebar-icono" />
              {expandido && <span className="sidebar-texto">Historial De Cliente</span>}
            </NavLink>
          </li>
          <li>
            <NavLink to="/insumos" className="sidebar-link">
              <Package size={20} className="sidebar-icono" />
              {expandido && <span className="sidebar-texto">Insumos</span>}
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;