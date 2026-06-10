import React from "react";
import { Link } from "react-router-dom";
import Header from "../Header/Header";
import "./Home.css";

function Home() {

  return (
    <div className="contenedor-inicio">
      <Header active="inicio" />

      <main className="principal-inicio">
        <section className="bienvenida">
          <h2>Panel de control</h2>
          <p>Accesos rápidos a las funciones principales del sistema.</p>
        </section>

        <section className="menu-principal">
          <Link to="/ControlAsistencia" className="tarjeta-menú">
            <h3>Registrar Asistencia</h3>
            <p>Entrada / Salida / Inasistencias</p>
          </Link>

          <Link to="/Novedades" className="tarjeta-menú">
            <h3>Gestionar Novedades</h3>
            <p>Vacaciones, permisos e incapacidades</p>
          </Link>

          <Link to="/Nomina" className="tarjeta-menú">
            <h3>Colaboradores</h3>
            <p>Registrar y actualizar perfiles</p>
          </Link>

          <Link to="/AreasTrabajo" className="tarjeta-menú">
            <h3>Áreas de trabajo</h3>
            <p>Asignar y organizar equipos</p>
          </Link>

          <Link to="/Reportes" className="tarjeta-menú">
            <h3>Reportes</h3>
            <p>Exportar en PDF/Excel</p>
          </Link>

          <Link to="/Roles" className="tarjeta-menú">
            <h3>Administrar roles</h3>
            <p>Permisos y perfiles</p>
          </Link>
        </section>
      </main>

      <footer className="pie-de-página-inicio">
        <p>© 2026 WorkAsis - Todos los derechos reservados</p>
      </footer>
    </div>
  );
}

export default Home;
