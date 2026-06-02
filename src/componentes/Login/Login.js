import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 Importa el hook
import logo from "../../logo.png";
import "./Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate(); // 👈 Inicializa el hook

  const handleLogin = (e) => {
    e.preventDefault();

    // Por ahora sin validaciones, siempre pasa
    if (!username || !password) {
      setError("Acceso directo sin validación (demo).");
    }

    // Redirige al Home
    navigate("/home");
  };

  return (
    <div className="loginContainer">
      <div className="logocontainer">
        <img src={logo} alt="Logo" className="logo" />
      </div>
      <h2>INICIAR SESIÓN</h2>

      <form onSubmit={handleLogin} className="loginForm">
        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="inputField"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="inputField"
        />

        {error && <p className="errorMessage">{error}</p>}

        <button type="submit" className="loginButton">
          Ingresar
        </button>
      </form>
    </div>
  );
};

export default Login;

