import React from "react";
import Header from "../Header/Header";
import "./Soporte.css";

function Soporte() {
  return (
    <div className="soporte-page">
      <Header active="soporte" />
      <main className="areas-container">
        <div className="areas-header">
          <h2>Soporte técnico</h2>
        </div>

        <section className="soporte-content">
          <p>En esta sección podrás reportar problemas o solicitar ayuda técnica.</p>
        </section>
      </main>
    </div>
  );
}

export default Soporte;
