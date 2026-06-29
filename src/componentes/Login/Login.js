import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../Header/Header";
import logo from "../../logo.png";
import "./Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // ============================
    // 1. LOGIN ESPECIAL PARA ADMIN
    // ============================
    if (username === "Admin" && password === "123456789") {
      const usuarioAdmin = {
        id: 0,
        nombre: "Administrador",
        rol: "Administrador",
        usuario: "Admin",
        photo: null,
        fechaIngreso: new Date().toISOString(),
        // 👇 estructura igual que colaboradores
        perfil: {
          permisos: [
            "perfil",
            "novedades",
            "reportes_asistencias",
            "colaboradores",
            "areas",
            "turnos",
            "nomina",
            "dashboard",
            "configuracion"
          ]
        },
        debeCambiarPassword: false
      };

      localStorage.setItem("usuarioActual", JSON.stringify(usuarioAdmin));
      navigate("/Home");
      return;
    }

    // ============================================
    // 2. LOGIN NORMAL PARA COLABORADORES CREADOS
    // ============================================
    const colaboradores = JSON.parse(localStorage.getItem("colaboradores")) || [];
    const perfiles = JSON.parse(localStorage.getItem("perfiles")) || [];

    const encontrado = colaboradores.find(
      (c) => c.usuario === username && c.password === password
    );

    if (!encontrado) {
      setError("Usuario o contraseña incorrectos");
      return;
    }

    const perfil = perfiles.find((p) => p.id === encontrado.id) || { permisos: [] };

    const usuarioSesion = {
      ...encontrado,
      perfil
    };

    localStorage.setItem("usuarioActual", JSON.stringify(usuarioSesion));

    // Si debe cambiar contraseña → redirigir
    if (encontrado.debeCambiarContra) {
      navigate("/CambiarContra");
      return;
    }

    // Redirección según rol
    if (usuarioSesion.role === "Operario") {
      navigate("/PerfilUsuario");
    } else {
      navigate("/Home");
    }
  };

  return (
    <div className="contenedor-ingreso">
      <Header />

      <div className="contenedor-logo">
        <img src={logo} alt="Logo" className="imagen-logo" />
      </div>

      <h2>INICIAR SESIÓN</h2>

      <form onSubmit={handleLogin} className="formulario-ingreso">
        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="campo-entrada"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="campo-entrada"
        />

        {error && <p className="mensaje-error">{error}</p>}

        <label className="recordar">
          <input type="checkbox" /> Recordar mi sesión
        </label>

        <Link to="/Recuperar" className="enlace-olvido">
          ¿Olvidaste tu contraseña?
        </Link>

        <Link to="/Crear" className="enlace-registro">
          ¿No tienes cuenta? Regístrate
        </Link>

        <button type="submit" className="boton-ingreso">
          Ingresar
        </button>
      </form>
    </div>
  );
};

export default Login;
