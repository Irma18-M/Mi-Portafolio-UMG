import React from "react";
import "../App.css";
import { FaBook, FaCode, FaBug, FaDatabase, FaFilePdf, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Tareas() {
  const navigate = useNavigate();

  return (
    <div className="App">
      {/* Botón de regreso */}
      <button className="back-button" onClick={() => navigate("/")}>
        <FaArrowLeft /> Volver al Inicio
      </button>

      <div className="card-content">
        <h2><FaBook /> Tareas e Investigaciones</h2>
        <p>
          En esta sección encontrarás las diferentes investigaciones y prácticas que he realizado durante el curso de Desarrollo Web. 
          Haz clic en cada una para ver el contenido detallado.
        </p>

        {/* --- Mini cards internas --- */}
        <div className="cards-grid">
          <div className="card" onClick={() => navigate("/tareas/formulario")}>
            <FaCode className="card-icon" />
            <h3>Formulario HTML</h3>
          </div>

          <div className="card" onClick={() => navigate("/tareas/hooks")}>
            <FaCode className="card-icon" />
            <h3>Hooks en React</h3>
          </div>

          <div className="card" onClick={() => navigate("/tareas/bugs")}>
            <FaBug className="card-icon" />
            <h3>Bugs (Errores Comunes)</h3>
          </div>

          <div className="card" onClick={() => navigate("/tareas/apis")}>
            <FaDatabase className="card-icon" />
            <h3>APIs</h3>
          </div>

          {/* --- Nueva Card: Glosario --- */}
          <div className="card" onClick={() => navigate("/tareas/glosario")}>
           <FaFilePdf className="card-icon" />
           <h3>Glosario de Siglas</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tareas;
