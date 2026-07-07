import { useState } from "react";
import SeccionFormulario from "../components/SeccionFormulario";
import "./Registro.css";

// Función que genera el código de dispositivo automáticamente

const generarCodigoDispositivo = (tipo, contador) => {
  //mapea siglas
  const siglas = {
    PC: "PC",
    Notebook: "NB",
    Celular: "CEL",
    Tablet: "TAB",
    Consola: "CON",
    Otro: "OTR",
  };

  const hoy = new Date();
  
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  
  const anio = String(hoy.getFullYear()).slice(-2);
 
  const numero = String(contador).padStart(3, "0");

  return `${siglas[tipo]}${numero}${mes}${anio}`;
};

function Registro() {
  
  const contadorTemporal = 1;

  // Cada propiedad del objeto es un campo distinto
  const [formulario, setFormulario] = useState({
    dni: "",
    nombre: "",
    telefono: "",
    email: "",
    tipo: "PC",
    marca: "",
    modelo: "",
    servicio: "Limpieza",
    descripcion: "",
    estado: "Pendiente",
  });

  //se ejecuta cada vez que el usurio escribe un campo
  const handleChange = (e) => {
    setFormulario({
      // ...formulario copia todos los campos anteriores y solo pisa el que cambió
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  // Se ejecuta cuando el usuario hace click en "Guardar Registro"
  // e.preventDefault() evita que la página se recargue 
  const handleSubmit = (e) => {
    e.preventDefault();
    const registro = {
      ...formulario,
      codigoDispositivo,
    };
    console.log("Registro enviado:", registro);
    // Después de conectar la DB, acá hacemos el fetch para guardar el dato
  };

  // El código se recalcula automáticamente cada vez que cambia el tipo
  const codigoDispositivo = generarCodigoDispositivo(formulario.tipo, contadorTemporal);

  return (
    <div className="registro-container">
      <h2 className="registro-titulo">Nuevo Registro</h2>

      {/* El form llama a handleSubmit cuando se envía */}
      <form onSubmit={handleSubmit} className="registro-form">

        <SeccionFormulario titulo="Cliente">
          <label>DNI</label>
          <input type="number" name="dni" value={formulario.dni} onChange={handleChange} placeholder="Ej: 40123456" required />

          <label>Nombre y Apellido</label>
          <input type="text" name="nombre" value={formulario.nombre} onChange={handleChange} placeholder="Ej: Juan Pérez" required />

          <label>Teléfono</label>
          <input type="tel" name="telefono" value={formulario.telefono} onChange={handleChange} placeholder="Ej: 1122334455" required />

          <label>Email</label>
          <input type="email" name="email" value={formulario.email} onChange={handleChange} placeholder="Ej: juan@email.com" />
        </SeccionFormulario>

        <SeccionFormulario titulo="Dispositivo">
          <label>Tipo</label>

          <select name="tipo" value={formulario.tipo} onChange={handleChange}>
            <option>PC</option>
            <option>Notebook</option>
            <option>Celular</option>
            <option>Tablet</option>
            <option>Consola</option>
            <option>Otro</option>
          </select>

          <label>Marca</label>
          <input type="text" name="marca" value={formulario.marca} onChange={handleChange} placeholder="Ej: Lenovo" required />

          <label>Modelo</label>
          <input type="text" name="modelo" value={formulario.modelo} onChange={handleChange} placeholder="Ej: ThinkPad X1" required />

          <label>Código de Dispositivo</label>
          <input type="text" value={codigoDispositivo} disabled className="input-disabled campo-completo" />
        </SeccionFormulario>

        <SeccionFormulario titulo="Servicio">
          <label>Tipo de Servicio</label>
          <select name="servicio" value={formulario.servicio} onChange={handleChange}>
            <option>Limpieza</option>
            <option>Formateo</option>
            <option>Reparación</option>
            <option>Armado</option>
          </select>

          <label>Estado</label>
          <input type="text" value="Pendiente" disabled className="input-disabled" />

          <label className="campo-completo">Descripción del problema</label>
          <textarea name="descripcion" value={formulario.descripcion} onChange={handleChange} placeholder="Describí el problema o falla del dispositivo..." rows={4} required />
        </SeccionFormulario>

        <button type="submit" className="registro-btn">Guardar Registro</button>

      </form>
    </div>
  );
}

export default Registro;