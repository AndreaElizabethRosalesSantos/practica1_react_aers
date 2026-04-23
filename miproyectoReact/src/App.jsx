import { useState } from 'react'
import './App.css'
import './App.css'

function App() {
  const nombre = "Elizabeth";
  const carrera = "Ingeniería en Sistemas";
  const edad = 23;

  const mensaje = edad >= 18 ? "Eres Mayor de edad" : "Eres Menor de edad";

  return (
    <div className="contenedor">

      <div className="tarjeta">
        <h1>Mi perfil</h1>

        <img
          src="/imagenes/yo.jpeg"
          alt="Mi foto"
          className="imagen"
        />

        <p><strong>Nombre:</strong> {nombre}</p>
        <p><strong>Carrera:</strong> {carrera}</p>
        <p><strong>Edad:</strong> {edad}</p>
        <p>{mensaje}</p>
      </div>

    </div>
  );
}

export default App;