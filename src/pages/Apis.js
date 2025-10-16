import React from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

function Apis() {
  const navigate = useNavigate();

  return (
    <div className="App">
      <button className="back-button" onClick={() => navigate("/tareas")}>
        ⬅ Volver
      </button>

      <header className="App-header">
        <h1>🔗Apis</h1>
      </header>

      <div className="content">
        <h2>🔹 ¿Qué es una API?</h2>
        <p>Una API (Application Programming Interface) es una interfaz que permite la comunicación entre diferentes programas o sistemas.
         Funciona como un medio que facilita el intercambio de información y funciones entre aplicaciones.
        </p>

        <h2>🔹 Para qué sirven las API?</h2>
        <p>Para conectar distintos programas</p>
        <p>Para compartir datos de forma segura.</p>
        <p>Para automatizar tareas entre sistemas</p>
        <p>Para integrar funciones sin necesidad de programalas desde cero</p>
        
        <h2>🔹 Tipos de API mas comunes: </h2>
        <p>1. APIs web: permiten la comunicación entre un servidor y una aplicación o sitio web. </p>
        <p>2. APIs de sistema operativo: permiten que las aplicaciones se comuniquen con el hardware del dispositivo. </p>
        <p>3. APIs de biblioteca o software: permiten que un programa utilice funciones de otro software.</p>
    
         <h2>🔹 Cómo funciona una API web:</h2>
        <p>1. Una aplicación realiza una solicitud (request) a la API.</p>
        <p>2. La API envia esa solicitud al servdor</p>
        <p>3.El servidor procesa la petición y devuelve una respuesta (response) con los datos solicitados. </p>

        <h2>🔹 Ventajas de las API:</h2>
        <p>✅Ahorra timpo de desarolllo</p>
        <p>✅ Facilita la integración de servicios.</p>
        <p>✅ Mejora la comunicación entre aplicaciones.</p>
        <p>✅ Permite un intercambio de datos más seguro.</p>
       
      </div>
    </div>
  );
}

export default Apis;
