import React, { useState } from "react";
import Header from "../Header/Header";

import "./Formularios.css";

function Crear() {

  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    direccion: "",
    telefono: "",
    documento: "",
    usuario: "",
    correo: "",
    contraseña: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos enviados:", formData);
    alert("Usuario registrado correctamente");
  };

  return (
    <div className="contenedor">
    <Header />
    <main className="Crear">
       <h2>Por favor complete los siguientes campos</h2>
     
      <form onSubmit={handleSubmit} className="datos">
          <input type="text" name="nombre" placeholder="Nombres" required onChange={handleChange} />
  
          <input type="text" name="apellido" placeholder="Apellidos" required onChange={handleChange} />

          <input type="text" name="direccion" placeholder="Direccion" required onChange={handleChange} />

          <input type="tel" name="telefono" placeholder="Telefono" required onChange={handleChange} />

          <input type="text" name="documento" placeholder="Documento" required onChange={handleChange} />

          <input type="email" name="correo" placeholder="Correo" required onChange={handleChange} />

          <input type="password" name="contraseña" placeholder="Contraseña" required onChange={handleChange} />
   
        <button type="submit">REGISTRARME</button>
      </form>
    </main>
    </div>
  );
}

export default Crear;
