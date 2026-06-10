import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header({ active = "" }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [menúAbierto, setMenúAbierto] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="encabezado-aplicación">
      <div className="marca">WorkAsis</div>
      {isMobile ? (
        <>
          <button 
            className={`botón-menú ${menúAbierto ? "abierto" : ""}`} 
            onClick={() => setMenúAbierto(!menúAbierto)}
          >
            ☰
          </button>
          <nav className={`menú-móvil ${menúAbierto ? "mostrar" : ""}`}>
            <ul>
              <li><Link to="/Home" onClick={() => setMenúAbierto(false)}>Inicio</Link></li>
              <li><Link to="/ControlAsistencia" onClick={() => setMenúAbierto(false)}>Asistencia</Link></li>
              <li><Link to="/Areastrabajo" onClick={() => setMenúAbierto(false)}>Áreas</Link></li>
              <li><Link to="/Nomina" onClick={() => setMenúAbierto(false)}>Colaboradores</Link></li>
              <li><Link to="/Novedades" onClick={() => setMenúAbierto(false)}>Gestionar Novedades</Link></li>
              <li><Link to="/Roles" onClick={() => setMenúAbierto(false)}>Administrar Roles</Link></li>
              <li><Link to="/Reportes" onClick={() => setMenúAbierto(false)}>Reportes</Link></li>
              <li><Link to="/Soporte" onClick={() => setMenúAbierto(false)}>Soporte</Link></li>
              <li><Link to="/login" onClick={() => setMenúAbierto(false)}>Cerrar Sesión</Link></li>
            </ul>
          </nav>
        </>
      ) : (
        <nav>
          <ul className="navegación-principal">
            <li className={active === "inicio" ? "activa" : ""}><Link to="/Home">Inicio</Link></li>
            <li className={active === "asistencia" ? "activa" : ""}><Link to="/ControlAsistencia">Asistencia</Link></li>
            <li className={active === "areas" ? "activa" : ""}><Link to="/Areastrabajo">Áreas</Link></li>
            <li className={active === "nomina" ? "activa" : ""}><Link to="/Nomina">Colaboradores</Link></li>
            <li className={active === "novedades" ? "activa" : ""}><Link to="/Novedades">Gestionar Novedades</Link></li>
            <li className={active === "roles" ? "activa" : ""}><Link to="/Roles">Administrar Roles</Link></li>
            <li className={active === "reportes" ? "activa" : ""}><Link to="/Reportes">Reportes</Link></li>
            <li className={active === "soporte" ? "activa" : ""}><Link to="/Soporte">Soporte Tecnico</Link></li>
            <li><Link to="/login">Cerrar Sesión</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Header;
