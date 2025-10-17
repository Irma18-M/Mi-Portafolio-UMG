import React from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

function Glosario() {
  const navigate = useNavigate();

  return (
    <div className="App">
      <button className="back-button" onClick={() => navigate("/tareas")}>
        <FaArrowLeft /> Volver a Tareas
      </button>

      <div className="card-content">
        <h2><FaFilePdf /> Glosario de Siglas</h2>
        <p>
          Esta tarea consistió en recopilar y definir las siglas que aparecían en una presentación.  
          El resultado fue un documento en formato PDF que contiene las definiciones de cada acrónimo técnico.
        </p>

        <p><b>Archivo del Glosario:</b></p>
        <a
          href="/glosario.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="cv-button"
        >
          📄 Ver Glosario
        </a>
      </div>
    </div>
  );
}

export default Glosario;
