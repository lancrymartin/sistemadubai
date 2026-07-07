import { useState, useEffect } from "react";
import SeccionFormulario from "../components/SeccionFormulario";
import "./Dispositivo.css";

function Dispositivo() {

  // Estado para el texto de búsqueda
  const [busqueda, setBusqueda] = useState("");

  // Todos los registros de la DB
  const [registros, setRegistros] = useState([]);

  // El registro seleccionado para editar
  const [seleccionado, setSeleccionado] = useState(null);

  // Campos de la ficha técnica y diagnóstico
  const [ficha, setFicha] = useState({
    microprocesador: "",
    ram: "",
    almacenamiento: "",
    detalles: "",
    trabajoRealizado: "",
    estado: "Pendiente",
  });

  // useEffect trae todos los registros al cargar la página
  useEffect(() => {
    fetch("http://localhost:3001/registros")
      .then((res) => res.json())
      .then((datos) => setRegistros(datos))
      .catch((err) => console.error("Error al cargar registros:", err));
  }, []);

  // Filtra los registros según lo que escribió el técnico
  // Busca por nombre de cliente O por código de dispositivo
  const resultados = busqueda.length > 1
    ? registros.filter((r) =>
        r.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        r.codigoDispositivo.toLowerCase().includes(busqueda.toLowerCase())
      )
    : [];

  // Cuando el técnico selecciona un resultado, cargamos sus datos en la ficha
  const handleSeleccionar = (registro) => {
    setSeleccionado(registro);
    setBusqueda("");
    // Si el registro ya tiene ficha cargada, la mostramos
    // Si no, dejamos los campos vacíos
    setFicha({
      microprocesador: registro.microprocesador || "",
      ram: registro.ram || "",
      almacenamiento: registro.almacenamiento || "",
      detalles: registro.detalles || "",
      trabajoRealizado: registro.trabajoRealizado || "",
      estado: registro.estado || "Pendiente",
    });
  };

  // Actualiza los campos de la ficha cuando el técnico escribe
  const handleChange = (e) => {
    setFicha({
      ...ficha,
      [e.target.name]: e.target.value,
    });
  };

  // Guarda los cambios en la DB usando PATCH
  // PATCH actualiza solo los campos que le mandamos, sin pisar el resto
  const handleGuardar = async (e) => {
    e.preventDefault();

    try {
      const respuesta = await fetch(`http://localhost:3001/registros/${seleccionado.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ficha),
      });

      if (respuesta.ok) {
        alert("Ficha actualizada correctamente!");

        // Actualizamos el registro en la lista local para que se refleje sin recargar
        setRegistros(registros.map((r) =>
          r.id === seleccionado.id ? { ...r, ...ficha } : r
        ));
        setSeleccionado({ ...seleccionado, ...ficha });
      }
    } catch (error) {
      console.error("Error al guardar:", error);
      alert("Error al guardar. ¿Está corriendo el servidor?");
    }
  };

  return (
    <div className="dispositivo-container">
      <h2 className="dispositivo-titulo">Dispositivos</h2>

      {/* Buscador */}
      <div className="dispositivo-buscador">
        <input
          type="text"
          placeholder="Buscar por nombre de cliente o código de dispositivo..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="dispositivo-input"
        />

      {/* Resultados de la búsqueda — aparecen debajo del input */}
        {resultados.length > 0 && (
          <ul className="dispositivo-resultados">
            {resultados.map((r) => (
              <li
                key={r.id}
                onClick={() => handleSeleccionar(r)}
                className="dispositivo-resultado-item"
              >
                <span className="resultado-codigo">{r.codigoDispositivo}</span>
                <span>{r.nombre} — {r.tipo} {r.marca} {r.modelo}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Si buscó algo pero no encontró nada */}
        {busqueda.length > 1 && resultados.length === 0 && (
          <p className="dispositivo-no-resultado">No se encontraron dispositivos.</p>
        )}
      </div>

      {/* Ficha del dispositivo seleccionado */}
      {seleccionado && (
        <form onSubmit={handleGuardar} className="dispositivo-form">

          {/* Datos del registro original — solo lectura */}
          <SeccionFormulario titulo="Datos del Registro">
            <label>Código</label>
            <input type="text" value={seleccionado.codigoDispositivo} disabled className="input-disabled" />

            <label>Cliente</label>
            <input type="text" value={seleccionado.nombre} disabled className="input-disabled" />

            <label>Dispositivo</label>
            <input type="text" value={`${seleccionado.tipo} ${seleccionado.marca} ${seleccionado.modelo}`} disabled className="input-disabled" />

            <label>Servicio</label>
            <input type="text" value={seleccionado.servicio} disabled className="input-disabled" />

            <label className="campo-completo">Descripción del problema</label>
            <textarea value={seleccionado.descripcion} disabled className="input-disabled campo-completo" rows={3} />
          </SeccionFormulario>

          {/* Ficha técnica — editable */}
          <SeccionFormulario titulo="Ficha Técnica">
            <label>Microprocesador</label>
            <input
              type="text"
              name="microprocesador"
              value={ficha.microprocesador}
              onChange={handleChange}
              placeholder="Ej: Intel Core i5-10400"
            />

            <label>RAM</label>
            <input
              type="text"
              name="ram"
              value={ficha.ram}
              onChange={handleChange}
              placeholder="Ej: 8GB DDR4"
            />

            <label>Almacenamiento</label>
            <input
              type="text"
              name="almacenamiento"
              value={ficha.almacenamiento}
              onChange={handleChange}
              placeholder="Ej: 512GB SSD"
            />

            <label className="campo-completo">Detalles</label>
            <textarea
              name="detalles"
              value={ficha.detalles}
              onChange={handleChange}
              placeholder="Condición física, observaciones..."
              rows={3}
            />
          </SeccionFormulario>

          {/* Diagnóstico y estado */}
          <SeccionFormulario titulo="Diagnóstico">
            <label className="campo-completo">Trabajo Realizado</label>
            <textarea
              name="trabajoRealizado"
              value={ficha.trabajoRealizado}
              onChange={handleChange}
              placeholder="Describí el trabajo realizado..."
              rows={4}
            />

            <label>Estado</label>
            {/* onChange acá cambia el estado del dispositivo */}
            <select name="estado" value={ficha.estado} onChange={handleChange}>
              <option>Pendiente</option>
              <option>En espera</option>
              <option>Finalizado</option>
            </select>
          </SeccionFormulario>

          <button type="submit" className="dispositivo-btn">Guardar Cambios</button>
        </form>
      )}
    </div>
  );
}

export default Dispositivo;