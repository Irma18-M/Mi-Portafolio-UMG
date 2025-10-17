import React, { useState } from "react";
import "../App.css";
import logoUMG from "../assets/logo-umg.png";
import Avatar from "../assets/Avatar.png";
import { useNavigate } from "react-router-dom";
import { FaBook, FaLaptopCode, FaUser, FaCertificate } from "react-icons/fa";

function Home() {
  const [showWelcome, setShowWelcome] = useState(true);
  const navigate = useNavigate();

  // --- Pantalla de bienvenida ---
  if (showWelcome) {
    return (
      <div className="welcome-page">
        <div className="welcome-card">
          <img src={Avatar} alt="Avatar" className="avatar" />
          <div className="welcome-text">
            <h1>Bienvenid@ a mi Portafolio</h1>
            <p>Explora mis tareas, investigaciones y proyectos web</p>
            <button onClick={() => setShowWelcome(false)}>🚀 Iniciar</button>
          </div>
        </div>
      </div>
    );
  }

  // --- Página principal ---
  return (
    <div className="App">
      <button className="back-button" onClick={() => setShowWelcome(true)}>
        ⬅ Volver a Bienvenida
      </button>

      {/* Barra de navegación */}
      <nav className="navbar">
        <img src={logoUMG} alt="Logo UMG" className="logo" />
        <h1>Mi Portafolio</h1>
      </nav>

      {/* Sección “Sobre mí” */}
      <section className="about-section">
        <h2><FaUser /> Sobre mí</h2>
        <p>
          ¡Hola! Soy <b>Irma Dinora Del Cid Moreno</b>, estudiante de Ingeniería en
          Sistemas en la Universidad Mariano Gálvez de Guatemala. Me gusta
          aprender sobre tecnología y descubrir cómo funcionan las cosas dentro
          del mundo de la informática. Aunque a veces el desarrollo me cuesta un
          poco, disfruto mucho mi carrera y cada día me esfuerzo por mejorar.
          Este portafolio muestra mis avances, tareas e investigaciones que he
          realizado a lo largo del curso de Desarrollo Web.
        </p>
        <a className="cv-button" href="/Mi CV .pdf" download>📄 Descargar CV</a>
      </section>

      {/* Cards principales */}
      <div className="cards-grid">
        {/* Card 1: Tareas */}
        <div className="card" onClick={() => navigate("/tareas")}>
          <FaBook className="card-icon" />
          <h3>Tareas e Investigaciones</h3>
        </div>

        {/* Card 2: Proyectos */}
        <div className="card" onClick={() => navigate("/proyectos")}>
          <FaLaptopCode className="card-icon" />
          <h3>Proyectos Realizados</h3>
        </div>

        {/* Card 3: Certificados */}
        <div className="card" onClick={() => navigate("/certificados")}>
          <FaCertificate className="card-icon" />
          <h3>Certificados y Diplomas</h3>
        </div>
      </div>
    </div>
  );
}

export default Home;
