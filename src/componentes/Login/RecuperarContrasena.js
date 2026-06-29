import React, { useState } from "react";
import Header from "../Header/Header";
import "./Formularios.css";

function Recuperar() {
  const [correo, setCorreo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Si el correo existe, enviaremos instrucciones.");
  };

  return (
    <div className="contenedor">
      <Header />    
    <div className="recupera">
      <h2>Recuperar Contraseña</h2>

      <form onSubmit={handleSubmit} className="recuperar">
        <label>Correo registrado:</label>
        <input
          type="email"
          placeholder="ejemplo@correo.com"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />

        <button type="submit">Recuperar</button>
      </form>
    </div>
  </div>
  );
}

export default Recuperar;
