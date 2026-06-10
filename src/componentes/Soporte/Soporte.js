import React from "react";
import Header from "../Header/Header";
import "./Soporte.css";

function Soporte() {
  return (
    <div className="página-soporte">
      <Header active="soporte" />
      <main className="contenedor-áreas">
        <div className="encabezado-áreas">
          <h2>Soporte técnico</h2>
        </div>

        <section className="contenido-soporte">
          <p>En esta sección podrás reportar problemas o solicitar ayuda técnica.</p>
        </section>
      </main>
    </div>
  );
}

export default Soporte;
