import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 Importa el hook
import logo from "../../logo.png";
import "./Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate(); // Inicializa el hook

  const handleLogin = (e) => {
    e.preventDefault();

    // Por ahora sin validaciones
    if (!username || !password) {
      setError("Acceso directo sin validación (demo).");
    }

    // Redirige al Home
    navigate("/home");
  };

  return (
    <div className="contenedor-ingreso">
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

        <button type="submit" className="boton-ingreso">
          Ingresar
        </button>
      </form>
    </div>
  );
};

export default Login;

