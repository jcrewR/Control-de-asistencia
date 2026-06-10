import React from "react";
import Header from "../Header/Header";
import "./Roles.css";

function Roles() {
  return (
    <div className="página-roles">
      <Header active="roles" />
      <main className="contenedor-áreas">
        <div className="encabezado-áreas">
          <h2>Administrar Roles</h2>
        </div>

        <section className="contenido-roles">
          <p>Esta sección permitirá crear y asignar roles y permisos.</p>
        </section>
      </main>
    </div>
  );
}

export default Roles;
