import React from "react";
import Header from "../Header/Header";
import "./Roles.css";

function Roles() {
  return (
    <div className="roles-page">
      <Header active="roles" />
      <main className="areas-container">
        <div className="areas-header">
          <h2>Administrar Roles</h2>
        </div>

        <section className="roles-content">
          <p>Esta sección permitirá crear y asignar roles y permisos.</p>
        </section>
      </main>
    </div>
  );
}

export default Roles;
