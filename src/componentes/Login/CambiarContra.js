import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CambiarContra.css";

function CambiarContra() {
  const navigate = useNavigate();

  const usuarioActual = JSON.parse(localStorage.getItem("usuarioActual"));

  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");
  const [error, setError] = useState("");

  if (!usuarioActual) {
    return <p>No hay sesión activa.</p>;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!password1.trim() || !password2.trim()) {
      setError("Debes llenar ambos campos");
      return;
    }

    if (password1 !== password2) {
      setError("Las contraseñas no coinciden");
      return;
    }

    // Actualizar colaborador en localStorage
    const colaboradores = JSON.parse(localStorage.getItem("colaboradores")) || [];

    const actualizados = colaboradores.map(c =>
      c.id === usuarioActual.id
        ? { ...c, password: password1, debeCambiarPassword: false }
        : c
    );

    localStorage.setItem("colaboradores", JSON.stringify(actualizados));

    // Actualizar sesión
    const nuevaSesion = {
      ...usuarioActual,
      password: password1,
      debeCambiarPassword: false
    };

    localStorage.setItem("usuarioActual", JSON.stringify(nuevaSesion));

    alert("Contraseña actualizada correctamente");
    navigate("/Home");
  }

  return (
    <div className="contenedor-cambiar-pass">
      <h2>Cambiar contraseña</h2>
      <p>Hola {usuarioActual.name || usuarioActual.nombre}, debes actualizar tu contraseña para continuar.</p>

      <form onSubmit={handleSubmit} className="form-cambiar-pass">
        <input
          type="password"
          placeholder="Nueva contraseña"
          value={password1}
          onChange={(e) => setPassword1(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirmar contraseña"
          value={password2}
          onChange={(e) => setPassword2(e.target.value)}
        />

        {error && <p className="error-pass">{error}</p>}

        <button type="submit" className="btn-guardar-pass">
          Guardar nueva contraseña
        </button>
      </form>
    </div>
  );
}

export default CambiarContra;
