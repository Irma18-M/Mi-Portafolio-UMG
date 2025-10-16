import React from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

function Bugs() {
  const navigate = useNavigate();

  return (
    <div className="App">
      <button className="back-button" onClick={() => navigate("/tareas")}>
        ⬅ Volver
      </button>

      <header className="App-header">
        <h1>🐞Bugs</h1>
      </header>

      <div className="content">
        <h2>🔹¿Qué son los bugs?</h2>
        <p>
          Un bug es un error o fallo en un programa,
         sistema o aplicación que hace que no funcione como debería. 
         Puede causar desde pequeños problemas (como que un botón no responda) hasta errores graves (como que el sistema se cierre o muestre datos incorrectos).
        </p>

        <h2>🔹 Tipos comunes de bugs:</h2>
        <h3>🧩 Errores de lógica:</h3>
        <p>El programa hace algo incorrecto porque la lógica del código está mal (por ejemplo, sumar en lugar de restar).</p>
        <h3>💥 Errores de ejecución (runtime):</h3>
        <p>Aparecen mientras el programa se está ejecutando (como dividir entre cero o acceder a una variable inexistente)..</p>
        <h3>🧠 Errores de sintaxis:</h3>
        <p>Ocurren cuando el código está mal escrito y no se puede ejecutar (falta un punto y coma, paréntesis, etc.).</p>
        <h3>🧾 Errores de interfaz:</h3>
        <p>Cuando algo visual o interactivo no funciona bien (como un botón o una ventana que no se muestra).</p>
        <h3>🔒 Errores de seguridad:</h3>
        <p>Cuando el bug permite accesos no autorizados o vulnerabilidades.</p>

        <h2>🔹 Causas comunes de los bugs:</h2>
        <ul>
          <li>Despistes o errores humanos al programar.</li>
          <li>Falta de pruebas (testing).</li>
          <li>Cambios en una parte del sistema que afectan otra.</li>
          <li>Problemas de compatibilidad (por ejemplo, entre versiones o sistemas operativos).</li>
        </ul>

        <h2>🔹 Cómo se detectan y corrigen:</h2>
        <ul>
          <li>Usando depuradores (debuggers) para analizar el código paso a paso.</li>
          <li>Realizando pruebas de software (testing).</li>
          <li>Leyendo los mensajes de error que da el programa.</li>
          <li>Usando herramientas como logs o consolas para ver qué falla.</li>
        </ul>
      </div>
    </div>
  );
}

export default Bugs;
