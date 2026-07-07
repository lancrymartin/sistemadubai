import "./SeccionFormulario.css";

// Este componente recibe un "titulo" y "children"
// "children" es todo lo que pongas adentro del componente cuando lo usás
// Es como un contenedor reutilizable con título y estilo ya aplicado
function SeccionFormulario({ titulo, children }) {
  return (
    <div className="registro-seccion">
      <h3>{titulo}</h3>
      <div className="registro-campos">
        {children}
      </div>
    </div>
  );
}

export default SeccionFormulario;