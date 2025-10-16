import React from "react";
import "../App.css";
import { FaArrowLeft, FaExternalLinkAlt, FaLaptopCode } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Proyectos() {
  const navigate = useNavigate();

  const proyectos = [
    {
      titulo: "Responsiv App",
      enlace: "https://responsiv-app.netlify.app/",
      descripcion: "Diseño adaptable para distintas resoluciones de pantalla."
    },
    {
      titulo: "Formulario de Registro",
      enlace: "https://detallespersonales.netlify.app/",
      descripcion: "Formulario de registro con validaciones y estilo limpio."
    },
    {
      titulo: "Formulario Web",
      enlace: "https://webformulario.netlify.app/",
      descripcion: "Formulario HTML y CSS interactivo para practicar estructura."
    },
    {
      titulo: "Hoja de Vida",
      enlace: "https://portafolioirma.netlify.app/",
      descripcion: "Mi portafolio en línea donde muestro mis avances y proyectos."
    },
  ];

  return (
    <div className="App">
      {/* Botón de regreso */}
      <button className="back-button" onClick={() => navigate("/")}>
        <FaArrowLeft /> Volver al Inicio
      </button>

      {/* Encabezado */}
      <header className="App-header">
        <FaLaptopCode style={{ marginRight: "8px" }} />
        <span>Proyectos Realizados</span>
      </header>

      {/* Contenedor de las mini cards */}
      <div className="cards-grid">
        {proyectos.map((p, index) => (
          <div className="card project-card" key={index}>
            <h3>{p.titulo}</h3>
            <p>{p.descripcion}</p>
            <a
              href={p.enlace}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              Ver Proyecto <FaExternalLinkAlt />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Proyectos;
