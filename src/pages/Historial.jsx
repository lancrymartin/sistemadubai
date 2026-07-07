import { useState, useEffect } from "react";
import "./Historial.css";

function Historial() {

  // Todos los registros de la DB
  const [registros, setRegistros] = useState([]);
  const [cargando, setCargando] = useState(true);

  // ID del registro que está siendo editado (null = ninguno)
  const [editandoId, setEditandoId] = useState(null);

  // Campos editables del registro seleccionado
  const [edicion, setEdicion] = useState({});

  // useEffect trae los registros al cargar la página
  useEffect(() => {
    fetch("http://localhost:3001/registros")
      .then((res) => res.json())
      .then((datos) => {
        setRegistros(datos);
        setCargando(false);
      })
      .catch((err) => {
        console.error("Error al cargar registros:", err);
        setCargando(false);
      });
  }, []);

  // Cuando el técnico hace click en "Editar", cargamos los datos de ese registro
  const handleEditar = (registro) => {
    setEditandoId(registro.id);
    setEdicion({
      nombre: registro.nombre,
      telefono: registro.telefono,
      email: registro.email,
      servicio: registro.servicio,
      descripcion: registro.descripcion,
      estado: registro.estado,
    });
  };

  // Actualiza los campos mientras el técnico escribe
  const handleChange = (e) => {
    setEdicion({
      ...edicion,
      [e.target.name]: e.target.value,
    });
  };

  // Guarda los cambios en la DB con PATCH
  const handleGuardar = async (id) => {
    try {
      const respuesta = await fetch(`http://localhost:3001/registros/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(edicion),
      });

      if (respuesta.ok) {
        // Actualizamos el registro en la lista local sin recargar
        setRegistros(registros.map((r) =>
          r.id === id ? { ...r, ...edicion } : r
        ));
        setEditandoId(null); // cerramos el modo edición
        alert("Registro actualizado correctamente!");
      }
    } catch (error) {
      console.error("Error al guardar:", error);
      alert("Error al guardar. ¿Está corriendo el servidor?");
    }
  };

  // Cancela la edición sin guardar nada
  const handleCancelar = () => {
    setEditandoId(null);
    setEdicion({});
  };

  return (
    <div className="historial-container">
      <h2 className="historial-titulo">Historial de Clientes</h2>

      {cargando ? (
        <p className="historial-cargando">Cargando registros...</p>
      ) : registros.length === 0 ? (
        <p className="historial-vacio">No hay registros cargados.</p>
      ) : (
        <table className="historial-tabla">
          <thead>
            <tr>
              <th>Código</th>
              <th>Cliente</th>
              <th>Dispositivo</th>
              <th>Servicio</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {registros.map((registro) => (
              // Si este registro está siendo editado, mostramos la fila de edición
              editandoId === registro.id ? (
                <tr key={registro.id} className="fila-editando">
                  <td>{registro.codigoDispositivo}</td>
                  <td>
                    <input
                      type="text"
                      name="nombre"
                      value={edicion.nombre}
                      onChange={handleChange}
                      className="historial-input"
                    />
                    <input
                      type="tel"
                      name="telefono"
                      value={edicion.telefono}
                      onChange={handleChange}
                      className="historial-input"
                      placeholder="Teléfono"
                    />
                    <input
                      type="email"
                      name="email"
                      value={edicion.email}
                      onChange={handleChange}
                      className="historial-input"
                      placeholder="Email"
                    />
                  </td>
                  <td>{registro.tipo} {registro.marca} {registro.modelo}</td>
                  <td>
                    <select
                      name="servicio"
                      value={edicion.servicio}
                      onChange={handleChange}
                      className="historial-select"
                    >
                      <option>Limpieza</option>
                      <option>Formateo</option>
                      <option>Reparación</option>
                      <option>Armado</option>
                    </select>
                    <textarea
                      name="descripcion"
                      value={edicion.descripcion}
                      onChange={handleChange}
                      className="historial-textarea"
                      rows={2}
                    />
                  </td>
                  <td>
                    <select
                      name="estado"
                      value={edicion.estado}
                      onChange={handleChange}
                      className="historial-select"
                    >
                      <option>Pendiente</option>
                      <option>En espera</option>
                      <option>Finalizado</option>
                    </select>
                  </td>
                  <td className="acciones">
                    <button
                      onClick={() => handleGuardar(registro.id)}
                      className="btn-guardar"
                    >
                      Guardar
                    </button>
                    <button
                      onClick={handleCancelar}
                      className="btn-cancelar"
                    >
                      Cancelar
                    </button>
                  </td>
                </tr>
              ) : (
                // Fila normal — solo muestra los datos
                <tr key={registro.id}>
                  <td>{registro.codigoDispositivo}</td>
                  <td>
                    <div>{registro.nombre}</div>
                    <div className="dato-secundario">{registro.telefono}</div>
                    <div className="dato-secundario">{registro.email}</div>
                  </td>
                  <td>{registro.tipo} {registro.marca} {registro.modelo}</td>
                  <td>{registro.servicio}</td>
                  <td>
                    <span className={`estado estado-${registro.estado.toLowerCase().replace(" ", "-")}`}>
                      {registro.estado}
                    </span>
                  </td>
                  <td className="acciones">
                    <button
                      onClick={() => handleEditar(registro)}
                      className="btn-editar"
                    >
                      Editar
                    </button>
                  </td>
                </tr>
              )
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Historial;