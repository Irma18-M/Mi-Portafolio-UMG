import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Tareas from "./pages/Tareas";
import FormularioHTML from "./pages/FormularioHTML";
import Hooks from "./pages/Hooks";
import Bugs from "./pages/Bugs";
import Apis from "./pages/Apis";
import Proyectos from "./pages/Proyectos";
import Certificados from "./pages/Certificados"; 
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tareas" element={<Tareas />} />
        <Route path="/tareas/formulario" element={<FormularioHTML />} />
        <Route path="/tareas/hooks" element={<Hooks />} />
        <Route path="/tareas/bugs" element={<Bugs />} />
        <Route path="/tareas/apis" element={<Apis />} />
        <Route path="/proyectos" element={<Proyectos />} /> {/* ✅ Nueva ruta */}
        <Route path="/certificados" element={<Certificados />} /> {/* ✅ Nueva ruta */}
      </Routes>
    </Router>
  );
}

export default App;
