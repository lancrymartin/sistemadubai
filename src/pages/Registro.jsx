import { useState } from "react";
import SeccionFormulario from "../components/SeccionFormulario";
import "./Registro.css";

// Función que genera el código de dispositivo automáticamente
// Recibe el tipo (PC, Notebook, etc.) y el número de contador
const generarCodigoDispositivo = (tipo, contador) => {
  // Objeto que mapea cada tipo a sus siglas
  const siglas = {
    PC: "PC",
    Notebook: "NB",
    Celular: "CEL",
    Tablet: "TAB",
    Consola: "CON",
    Otro: "OTR",
  };

  const hoy = new Date();
  // getMonth() devuelve 0-11, por eso le sumamos 1
  // padStart(2, "0") agrega un 0 adelante si el mes tiene un solo dígito (ej: 07)
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  // slice(-2) agarra los últimos 2 caracteres del año (2026 → "26")
  const anio = String(hoy.getFullYear()).slice(-2);
  // padStart(3, "0") formatea el contador a 3 dígitos (1 → "001")
  const numero = String(contador).padStart(3, "0");

  return `${siglas[tipo]}${numero}${mes}${anio}`;
};

function Registro() {

  // Estado del formulario — cada propiedad es un campo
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

  // Contador para el código de dispositivo
  // Se actualiza cada vez que se guarda un registro
  const [contador, setContador] = useState(1);

  // El código se recalcula automáticamente cada vez que cambia el tipo o el contador
  const codigoDispositivo = generarCodigoDispositivo(formulario.tipo, contador);

  // Se ejecuta cada vez que el usuario escribe en un campo
  // e.target.name = nombre del campo, e.target.value = lo que escribió
  const handleChange = (e) => {
    setFormulario({
      ...formulario, // copia todos los campos anteriores
      [e.target.name]: e.target.value, // pisa solo el que cambió
    });
  };

  // Se ejecuta cuando el usuario hace click en "Guardar Registro"
  const handleSubmit = async (e) => {
    e.preventDefault(); // evita que la página se recargue

    try {
      // Primero consultamos cuántos registros hay para calcular el contador real
      const respuestaContador = await fetch("http://localhost:3001/registros");
      const registrosExistentes = await respuestaContador.json();
      const nuevoContador = registrosExistentes.length + 1;

      // Generamos el código final con el contador real de la DB
      const codigoFinal = generarCodigoDispositivo(formulario.tipo, nuevoContador);

      // Armamos el objeto completo a guardar
      const registro = {
        ...formulario,
        codigoDispositivo: codigoFinal,
      };

      // Enviamos el registro a JSON Server con método POST
      const respuesta = await fetch("http://localhost:3001/registros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registro), // convertimos el objeto a texto JSON
      });

      if (respuesta.ok) {
        // Mostramos el código generado en la alerta
        alert(`Registro guardado correctamente! Código: ${codigoFinal}`);

        // Actualizamos el contador para el próximo registro
        setContador(nuevoContador + 1);

        // Limpiamos el formulario a sus valores iniciales
        setFormulario({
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
      }
    } catch (error) {
      // Si el servidor no está corriendo o hay un error de red
      console.error("Error al guardar:", error);
      alert("Error al guardar el registro. ¿Está corriendo el servidor?");
    }
  };

  return (
    <div className="registro-container">
      <h2 className="registro-titulo">Nuevo Registro</h2>

      {/* onSubmit llama a handleSubmit cuando se envía el formulario */}
      <form onSubmit={handleSubmit} className="registro-form">

        {/* SeccionFormulario es nuestro componente reutilizable
            recibe "titulo" como prop y los campos como "children" */}
        <SeccionFormulario titulo="Cliente">
          <label>DNI</label>
          <input
            type="number"
            name="dni"
            value={formulario.dni}
            onChange={handleChange}
            placeholder="Ej: 40123456"
            required
          />

          <label>Nombre y Apellido</label>
          <input
            type="text"
            name="nombre"
            value={formulario.nombre}
            onChange={handleChange}
            placeholder="Ej: Julieta Santillan "
            required
          />

          <label>Teléfono</label>
          <input
            type="tel"
            name="telefono"
            value={formulario.telefono}
            onChange={handleChange}
            placeholder="Ej: 1122334455"
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formulario.email}
            onChange={handleChange}
            placeholder="Ej: julieta@email.com"
          />
        </SeccionFormulario>

        <SeccionFormulario titulo="Dispositivo">
          <label>Tipo</label>
          {/* Al cambiar el select, handleChange actualiza formulario.tipo
              y el código de dispositivo se regenera automáticamente */}
          <select name="tipo" value={formulario.tipo} onChange={handleChange}>
            <option>PC</option>
            <option>Notebook</option>
            <option>Celular</option>
            <option>Tablet</option>
            <option>Consola</option>
            <option>Otro</option>
          </select>

          <label>Marca</label>
          <input
            type="text"
            name="marca"
            value={formulario.marca}
            onChange={handleChange}
            placeholder="Ej: Lenovo"
            required
          />

          <label>Modelo</label>
          <input
            type="text"
            name="modelo"
            value={formulario.modelo}
            onChange={handleChange}
            placeholder="Ej: ThinkPad X1"
            required
          />

          <label>Código de Dispositivo</label>
          {/* disabled = no se puede editar, se genera automáticamente */}
          <input
            type="text"
            value={codigoDispositivo}
            disabled
            className="input-disabled campo-completo"
          />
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
          {/* El estado siempre arranca en Pendiente, no se puede cambiar acá */}
          <input
            type="text"
            value="Pendiente"
            disabled
            className="input-disabled"
          />

          <label className="campo-completo">Descripción del problema</label>
          <textarea
            name="descripcion"
            value={formulario.descripcion}
            onChange={handleChange}
            placeholder="Describí el problema o falla del dispositivo..."
            rows={4}
            required
          />
        </SeccionFormulario>

        <button type="submit" className="registro-btn">Guardar Registro</button>

      </form>
    </div>
  );
}

export default Registro;