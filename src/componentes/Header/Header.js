import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css";

function Header({ active = "" }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuUsuario, setMenuUsuario] = useState(false);

  const navigate = useNavigate();

  // Usuario actual
  const usuario = JSON.parse(localStorage.getItem("usuarioActual"));

  // Cerrar sesión
  function logout() {
    localStorage.removeItem("usuarioActual");
    navigate("/login");
  }

  // Cerrar menú al hacer clic afuera
  useEffect(() => {
    function handleClickOutside(e) {
      if (
        !e.target.closest(".usuario-header") &&
        !e.target.closest(".menu-usuario")
      ) {
        setMenuUsuario(false);
      }
    }

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Verificar permisos
  function tienePermiso(permiso) {
    return usuario?.perfil?.permisos?.includes(permiso);
  }

  // ============================
  // HEADER PARA LOGIN / SOPORTE
  // ============================
  if (!usuario) {
    return (
      <header className="app-header">
        <div className="brand" onClick={() => navigate("/")}>WorkAsis</div>

        <nav>
          <ul className="main-nav">
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/Soporte">Soporte</Link></li>
          </ul>
        </nav>
      </header>
    );
  }

  // ============================
  // HEADER PARA USUARIOS LOGUEADOS
  // ============================
  return (
    <header className="app-header">
      <div className="brand" onClick={() => navigate("/")}>WorkAsis</div>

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
              {usuario.role !== "Operario" && (
                <li><Link to="/Home" onClick={() => setMenuOpen(false)}>Inicio</Link></li>
              )}

              {tienePermiso("reportes_asistencias") && (
                <li><Link to="/ControlAsistencia" onClick={() => setMenuOpen(false)}>Asistencia</Link></li>
              )}

              {tienePermiso("nomina") && (
                <li><Link to="/Nomina" onClick={() => setMenuOpen(false)}>Supervisor</Link></li>
              )}

              {tienePermiso("novedades") && (
                <li><Link to="/Novedades" onClick={() => setMenuOpen(false)}>Novedades</Link></li>
              )}

              {tienePermiso("reportes_asistencias") && (
                <li><Link to="/Reportes" onClick={() => setMenuOpen(false)}>Reportes</Link></li>
              )}

              {/* FOTO DEL USUARIO */}
              <li className="usuario-header" onClick={() => setMenuUsuario(!menuUsuario)}>
                {usuario?.photo ? (
                  <img src={usuario.photo} alt="avatar" className="avatar-usuario" />
                ) : (
                  <span>{usuario?.name || "Usuario"}</span>
                )}
              </li>

              {/* MENÚ DEL USUARIO (AQUÍ VA SOPORTE AHORA) */}
              {menuUsuario && (
                <div className="menu-usuario">
                  <button onClick={() => navigate("/PerfilUsuario")}>Perfil</button>
                  <button onClick={() => navigate("/CambiarPassword")}>Cambiar contraseña</button>
                  <button onClick={() => navigate("/Soporte")}>Soporte</button>
                  <button onClick={logout}>Cerrar sesión</button>
                </div>
              )}
            </ul>
          </nav>
        </>
      ) : (
        <nav>
          <ul className="main-nav">
            {usuario.role !== "Operario" && (
              <li className={active === "home" ? "active" : ""}>
                <Link to="/Home">Inicio</Link>
              </li>
            )}

            {tienePermiso("reportes_asistencias") && (
              <li className={active === "asistencia" ? "active" : ""}>
                <Link to="/ControlAsistencia">Asistencia</Link>
              </li>
            )}

            {tienePermiso("nomina") && (
              <li className={active === "nomina" ? "active" : ""}>
                <Link to="/Nomina">Supervisor</Link>
              </li>
            )}

            {tienePermiso("novedades") && (
              <li className={active === "novedades" ? "active" : ""}>
                <Link to="/Novedades">Novedades</Link>
              </li>
            )}

            {tienePermiso("reportes_asistencias") && (
              <li className={active === "reportes" ? "active" : ""}>
                <Link to="/Reportes">Reportes</Link>
              </li>
            )}

            {/* FOTO DEL USUARIO */}
            <li className="usuario-header" onClick={() => setMenuUsuario(!menuUsuario)}>
              {usuario?.photo ? (
                <img src={usuario.photo} alt="avatar" className="avatar-usuario" />
              ) : (
                <span>{usuario?.name || "Usuario"}</span>
              )}
            </li>
          </ul>

          {/* MENÚ DEL USUARIO (AQUÍ VA SOPORTE AHORA) */}
          {menuUsuario && (
            <div className="menu-usuario">
              <button onClick={() => navigate("/PerfilUsuario")}>Perfil</button>
              <button onClick={() => navigate("/CambiarPassword")}>Cambiar contraseña</button>
              <button onClick={() => navigate("/Soporte")}>Soporte</button>
              <button onClick={logout}>Cerrar sesión</button>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}

export default Header;
