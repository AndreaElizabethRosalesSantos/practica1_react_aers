import { useState } from 'react'
import './App.css'

function App() {
  const nombre = "Elizabeth";
  const carrera = "Ingeniería en Sistemas";
  const edad = 23;

  const mensaje = edad >= 18 ? "Mayor de edad" : "Menor de edad";
  const esMayor = edad >= 18;

  return (
    <div className="page">
      <div className="card">

        {/* Encabezado decorativo */}
        <div className="card__header">
          <span className="card__header-label">Perfil Estudiantil</span>
          <h1 className="card__title">Mi perfil</h1>
        </div>

        {/* Avatar */}
        <div className="card__avatar-wrapper">
          <img
            src="/imagenes/yo.jpeg"
            alt="Mi foto"
            className="card__avatar"
          />
          <div className="card__avatar-ring" />
        </div>

        {/* Nombre destacado */}
        <p className="card__name">{nombre}</p>
        <p className="card__career">{carrera}</p>

        <div className="card__divider" />

        {/* Info */}
        <div className="card__info">
          <div className="card__row">
            <span className="card__label">Nombre</span>
            <span className="card__value">{nombre}</span>
          </div>
          <div className="card__row">
            <span className="card__label">Carrera</span>
            <span className="card__value">{carrera}</span>
          </div>
          <div className="card__row">
            <span className="card__label">Edad</span>
            <span className="card__value">{edad} años</span>
          </div>
        </div>

        {/* Badge */}
        <span className={`card__badge ${esMayor ? 'card__badge--mayor' : 'card__badge--menor'}`}>
          {mensaje}
        </span>

      </div>
    </div>
  );
}

export default App;