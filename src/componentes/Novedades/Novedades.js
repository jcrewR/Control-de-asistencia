import React from "react";
import Header from "../Header/Header";
import "./Novedades.css";

function Novedades() {
  return (
    <div className="novedades-page">
      <Header active="novedades" />
      <main className="areas-container">
        <div className="areas-header">
          <h2>Gestionar Novedades</h2>
        </div>

        <section className="novedades-content">
          <p>Esta sección permitirá agregar, consultar y aprobar novedades (vacaciones, permisos, incapacidades).</p>
        </section>
      </main>
    </div>
  );
}

export default Novedades;
