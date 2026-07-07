import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <h1>Dubai <span>Gaming</span></h1>
      </div>

      <div className="header-usuario">
        <span className="header-avatar">👤</span>
        <span className="header-nombre">Técnico</span>
      </div>
    </header>
  );
}

export default Header;