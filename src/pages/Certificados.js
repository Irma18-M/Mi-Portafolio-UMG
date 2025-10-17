import React from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";

function Certificados() {
  const navigate = useNavigate();

  // Lista de certificados
  const certificados = [
    {
      titulo: "Diploma en Ethical Hacking",
      imagen: "/certificados/ethical-hacking.jpg",
      enlace: "/certificados/ethical-hacking.jpg",
      descripcion: "Emitido por Universidad Mariano Gálvez - 2025",
    },
    {
      titulo: "Certificado Front End Development Libraries",
      imagen: "/certificados/frontend.jpg",
      enlace: "/certificados/frontend.jpg",
      descripcion: "Emitido por freeCodeCamp - 2025",
    },
    {
      titulo: "Certificado SCRUM FOUNDATION",
      imagen: "/certificados/scrum.jpg",
      enlace: "/certificados/scrum.jpg",
      descripcion: "Emitido por CertiProf - 2025",
    },
  ];

  return (
    <div className="App">
      <button className="back-button" onClick={() => navigate("/")}>
        ⬅ Volver al inicio
      </button>

      <h2 className="section-title">
        <FaAward /> Certificados y Diplomas
      </h2>
      <p className="section-subtitle">
        Aquí puedes ver algunos de mis certificados obtenidos durante mi formación universitaria, los cuales reflejan los conocimientos, habilidades y logros adquiridos a lo largo de la carrera.
      </p>

      <div className="certificados-grid">
        {certificados.map((cert, index) => (
          <div key={index} className="cert-card">
            <img src={cert.imagen} alt={cert.titulo} className="cert-img" />
            <h3>{cert.titulo}</h3>
            <p>{cert.descripcion}</p>
            <a
              href={cert.enlace}
              target="_blank"
              rel="noopener noreferrer"
              className="view-btn"
            >
              Ver certificado <FaExternalLinkAlt />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certificados;
