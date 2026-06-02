import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header({ active = "" }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="app-header">
      <div className="brand">WorkAsis</div>
      {isMobile ? (
        <>
          <button 
            className={`menu-toggle ${menuOpen ? "open" : ""}`} 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
          <nav className={`mobile-menu ${menuOpen ? "show" : ""}`}>
            <ul>
              <li><Link to="/" onClick={() => setMenuOpen(false)}>Inicio</Link></li>
              <li><Link to="/ControlAsistencia" onClick={() => setMenuOpen(false)}>Asistencia</Link></li>
              <li><Link to="/Areastrabajo" onClick={() => setMenuOpen(false)}>Áreas</Link></li>
              <li><Link to="/Nomina" onClick={() => setMenuOpen(false)}>Colaboradores</Link></li>
              <li><Link to="/Novedades" onClick={() => setMenuOpen(false)}>Gestionar Novedades</Link></li>
              <li><Link to="/Roles" onClick={() => setMenuOpen(false)}>Administrar Roles</Link></li>
              <li><Link to="/Reportes" onClick={() => setMenuOpen(false)}>Reportes</Link></li>
              <li><Link to="/Soporte" onClick={() => setMenuOpen(false)}>Soporte</Link></li>
              <li><Link to="/login" onClick={() => setMenuOpen(false)}>Cerrar Sesión</Link></li>
            </ul>
          </nav>
        </>
      ) : (
        <nav>
          <ul className="main-nav">
            <li className={active === "home" ? "active" : ""}><Link to="/">Inicio</Link></li>
            <li className={active === "asistencia" ? "active" : ""}><Link to="/ControlAsistencia">Asistencia</Link></li>
            <li className={active === "areas" ? "active" : ""}><Link to="/Areastrabajo">Áreas</Link></li>
            <li className={active === "nomina" ? "active" : ""}><Link to="/Nomina">Colaboradores</Link></li>
            <li className={active === "novedades" ? "active" : ""}><Link to="/Novedades">Gestionar Novedades</Link></li>
            <li className={active === "roles" ? "active" : ""}><Link to="/Roles">Administrar Roles</Link></li>
            <li className={active === "reportes" ? "active" : ""}><Link to="/Reportes">Reportes</Link></li>
            <li className={active === "soporte" ? "active" : ""}><Link to="/Soporte">Soporte Tecnico</Link></li>
            <li><Link to="/login">Cerrar Sesión</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Header;
