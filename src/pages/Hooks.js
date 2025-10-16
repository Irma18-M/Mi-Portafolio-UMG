import React from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

function Hooks() {
  const navigate = useNavigate();

  return (
    <div className="App">
      <button className="back-button" onClick={() => navigate("/tareas")}>
        ⬅ Volver
      </button>

      <header className="App-header">
        <h1>⚛️ Hooks en React</h1>
      </header>

      <div className="content">
        <p>Los Hooks son funciones especiales de React que permiten usar características como el estado o el ciclo de vida en componentes funcionales.
Aquí tienes los principales 👇</p>

        <h3>1. useState</h3>
        <p>Permite agregar y manejar estado en un componente funcional.</p> 
        <p>Cuándo usarlo: Cuando necesitas guardar y actualizar datos (como contadores, formularios, etc.).</p>
        
        <h3>2. useEffect</h3>
        <p>Permite ejecutar efectos secundarios, como llamadas a APIs o cambios en el DOM.</p>
        <p>Cuándo usarlo: Cuando necesitas que algo suceda después de que el componente se renderice.</p>

        <h3>3. useMemo</h3>
        <p>Memoriza el resultado de una función para evitar cálculos innecesarios.</p>
        <p>Cuándo usarlo: Cuando una función o valor tarda en procesarse y no debe recalcularse siempre.</p>

         <h3>4. useRef</h3>
        <p>Crea una referencia mutable que persiste entre renderizados.</p>
        <p>Cuándo usarlo: Para acceder a elementos del DOM o guardar valores sin provocar un re-render.</p>
       
        <h3>5. useContext</h3>
        <p> Permite acceder a datos globales sin tener que pasarlos por props.</p>
        <p>Cuándo usarlo: Cuando varios componentes necesitan acceder al mismo dato (por ejemplo, usuario o tema).</p>
        
        <h3>6. useReducer</h3>
        <p>Maneja estados complejos con acciones, similar a Redux.</p>
        <p>Cuándo usarlo: Cuando el estado tiene múltiples valores o reglas de actualización.</p>
        
        <h3>7. useCallback</h3>
        <p>Memoriza una función para que no se vuelva a crear en cada render.</p>
        <p>Cuándo usarlo:Cuando pasas funciones a componentes hijos para mejorar el rendimiento.</p>
      </div>
    </div>
  );
}

export default Hooks;
