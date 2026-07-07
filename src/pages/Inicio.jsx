import { useState, useEffect } from "react";
import "./Inicio.css";

function Inicio() {

  const [registros, setRegistros] = useState([]);
  const [cargando, setCargando] = useState(true);

  // useEffect trae todos los registros al cargar la página
  useEffect(() => {
    fetch("http://localhost:3001/registros")
      .then((res) => res.json())
      .then((datos) => {
        setRegistros(datos);
        setCargando(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        setCargando(false);
      });
  }, []);

  // Calculamos los totales filtrando por estado
  const total = registros.length;
  const pendientes = registros.filter((r) => r.estado === "Pendiente").length;
  const enEspera = registros.filter((r) => r.estado === "En espera").length;
  const finalizados = registros.filter((r) => r.estado === "Finalizado").length;

  // Últimos 5 registros cargados (los más recientes van al final del array)
  const ultimos = [...registros].reverse().slice(0, 5);

  // Registros con estado Pendiente
  const listaP = registros.filter((r) => r.estado === "Pendiente");

  if (cargando) return <p className="inicio-cargando">Cargando...</p>;

  return (
    <div className="inicio-container">
      <h2 className="inicio-titulo">Panel de Control</h2>

      {/* Tarjetas de resumen */}
      <div className="inicio-cards">
        <div className="card card-total">
          <span className="card-numero">{total}</span>
          <span className="card-label">Total Registros</span>
        </div>
        <div className="card card-pendiente">
          <span className="card-numero">{pendientes}</span>
          <span className="card-label">Pendientes</span>
        </div>
        <div className="card card-espera">
          <span className="card-numero">{enEspera}</span>
          <span className="card-label">En Espera</span>
        </div>
        <div className="card card-finalizado">
          <span className="card-numero">{finalizados}</span>
          <span className="card-label">Finalizados</span>
        </div>
      </div>

      <div className="inicio-grid">

        {/* Últimos registros */}
        <div className="inicio-seccion">
          <h3 className="seccion-titulo">Últimos Registros</h3>
          {ultimos.length === 0 ? (
            <p className="inicio-vacio">No hay registros cargados.</p>
          ) : (
            <ul className="inicio-lista">
              {ultimos.map((r) => (
                <li key={r.id} className="inicio-item">
                  <div className="item-info">
                    <span className="item-codigo">{r.codigoDispositivo}</span>
                    <span className="item-nombre">{r.nombre}</span>
                    <span className="item-detalle">{r.tipo} {r.marca} — {r.servicio}</span>
                  </div>
                  <span className={`estado estado-${r.estado.toLowerCase().replace(" ", "-")}`}>
                    {r.estado}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Lista de pendientes */}
        <div className="inicio-seccion">
          <h3 className="seccion-titulo">Pendientes</h3>
          {listaP.length === 0 ? (
            <p className="inicio-vacio">No hay registros pendientes. 🎉</p>
          ) : (
            <ul className="inicio-lista">
              {listaP.map((r) => (
                <li key={r.id} className="inicio-item">
                  <div className="item-info">
                    <span className="item-codigo">{r.codigoDispositivo}</span>
                    <span className="item-nombre">{r.nombre}</span>
                    <span className="item-detalle">{r.tipo} {r.marca} — {r.servicio}</span>
                  </div>
                  <span className="estado estado-pendiente">Pendiente</span>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}

export default Inicio;