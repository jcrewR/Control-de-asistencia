import React from "react";
import { Link } from "react-router-dom";
import Header from "../Header/Header";
import FechaHora from "../Home/FechaHora";
import Footer from "../Header/Footer";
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
          <FechaHora/>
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
            <h3>Supervisor</h3>
            <p>Registrar y actualizar perfiles</p>
          </Link>

          <Link to="/Reportes" className="tarjeta-menú">
            <h3>Reportes</h3>
            <p>Exportar en PDF/Excel</p>
          </Link>
        </section>
      </main>
      <Footer/>
    </div>
  );
}

export default Home;
