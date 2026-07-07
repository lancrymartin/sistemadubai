import { NavLink } from "react-router-dom";
import logo from "../assets/logos/logo-completo.png" ;
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <img src={logo} alt="Logo" className="header-img" />
      </div>

      <div className="header-usuario">
        <span className="header-avatar">👤</span>
        <span className="header-nombre">Técnico</span>
      </div>
    </header>
  );
}

export default Header;