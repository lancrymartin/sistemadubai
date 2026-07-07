import { useNavigate } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  // useNavigate nos permite navegar a otra ruta desde el código
  const navigate = useNavigate();

  return (
    <div className="notfound-container">
      <div className="notfound-contenido">
        <h1 className="notfound-codigo">404</h1>
        <h2 className="notfound-titulo">Página no encontrada</h2>
        <p className="notfound-mensaje">
          La página que buscás no existe o fue movida.
        </p>
        <button
          className="notfound-btn"
          onClick={() => navigate("/")}
        >
          Volver al Inicio
        </button>
      </div>
    </div>
  );
}

export default NotFound;