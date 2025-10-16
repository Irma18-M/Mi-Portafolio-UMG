import React from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

function FormularioHTML() {
  const navigate = useNavigate();

  return (
    <div className="App">
      <button className="back-button" onClick={() => navigate("/tareas")}>
        ⬅ Volver
      </button>

      <header className="App-header">
        <h1>📝 Investigación: Formularios en HTML</h1>
      </header>

      <div className="content">
        <h2>Introducción</h2>
        <p>
          El objetivo de esta investigación es proporcionar una visión completa sobre los elementos HTML utilizados en formularios, cómo funcionan y sus tipos, así como una exploración sobre CSS, frameworks de estilo y el uso de media queries.
        </p>

        <h2>Elementos de Formulario</h2>
        <h3>🔹 Elemento input </h3>
        <p>Permite la entada de datos del usuario. Su comportamiento depende del atributo type.</p>
        <h3>Tipos principales: </h3>
        <ul>
          <li>type="text" — Campo de texto estandar.</li>
          <li>type="password" — Campo de contraseña.</li>
          <li>type="email" — Para direcciones de correo electrónico.</li>
          <li>type="checkbox" — Casilla de verificación.</li>
          <li>type="radio" → Botones de opción (solo uno por grupo).</li>
          <li>type="submit" → Botón para enviar el formulario.</li>
          <li>type="file" → Permite seleccionar archivos.</li>
        </ul>

        <h3>🔹 Elemento textarea </h3>
        <p>Se usa para ingresar texto largo o de varias líneas, como comentarios o descripciónes</p>
        <h2>Atributos importantes:</h2>
        <ul>
         <li> rows: número de filas visibles.</li>
        <li>cols: número de columnas visibles.</li>
        </ul>

        <h3>🔹 Elemento Select </h3>
        <p>Crea un menú desplegable de opciones.
          Cada opción se define con el elemento (option).
            El atributo selected permite preseleccionar una opción.</p>
      
      <h2>🎨 CSS y Frameworks de Estilo</h2>
      <h3>🔹 CSS (Cascading Style Sheets)</h3>
      <p>Define cómo se muestran los elementos HTML (colores, márgenes, tamaños, fuentes, etc.).</p>
      
      <h3>🔹Frameworks de estilo</h3>
      <p>Facilita el diseño y desarrollo de sitios web responsivos.</p>
      <h3> Principales Frameworks:</h3>
        <ul>
          <li>Bootstrap:componentes prediseñados y faciles de usar.</li>
          <li>Tailwind CSS:clases utilitarias para control total del diseño.</li>
          <li>Materialize:basado en Material Design, con estilo moderno y limpio.</li>
          <li>Bulma: utiliza Felxbox para crear diseños responnsivos facilmente.</li>
        </ul>

        <h2>Conclusión</h2>
        <p>
          Los formularios HTML, junto con CSS y media queries, son fundamentales para crear interfaces modernas y responsivas.
        </p>
      </div>
    </div>
  );
}

export default FormularioHTML;
