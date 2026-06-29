import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import Footer from "../Header/Footer";
import Colaborador from "../Nomina/Colaborador";
import "./PerfilUsuario.css";

const Perfil = () => {
  const [usuario, setUsuario] = useState(null);
  const [editarColaborador, setEditarColaborador] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("usuarioActual"));
    setUsuario(data);
  }, []);

  if (!usuario) {
    return <p>Cargando perfil...</p>;
  }

  // Colores dinámicos según rol
  const rolColor = {
    Administrador: "#e74c3c",
    Supervisor: "#3498db",
    Operario: "#2ecc71"
  };

  return (
    <div className="pagina-perfil">
      <Header active="perfil" />

      <div className="perfil-contenedor">

        {/* ========================= */}
        {/* 1. ENCABEZADO DEL PERFIL */}
        {/* ========================= */}
        <div className="perfil-header-card">
          <div className="perfil-avatar-grande">
            {usuario.photo ? (
              <img src={usuario.photo} alt="avatar" />
            ) : (
              <div className="avatar-placeholder-grande">
                {usuario.name?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          <div className="perfil-header-info">
            <h2>{usuario.name}</h2>

            <span
              className="rol-badge"
              style={{ backgroundColor: rolColor[usuario.role] }}
            >
              {usuario.role}
            </span>

            <p className="fecha-ingreso">
              Ingreso: {new Date(usuario.fechaIngreso).toLocaleDateString()}
            </p>

            <div className="perfil-header-botones">
              <button
                className="btn-editar-perfil"
                onClick={() => setEditarColaborador(usuario)}
              >
                Editar información
              </button>

              <button
                className="btn-cambiar-pass"
                onClick={() => (window.location.href = "/CambiarContra")}
              >
                Cambiar contraseña
              </button>
            </div>
          </div>
        </div>

        {/* ========================= */}
        {/* 2. INFORMACIÓN PERSONAL   */}
        {/* ========================= */}
        <div className="perfil-info-card">
          <h3>Información personal</h3>

          <div className="info-grid">
            <p><strong>Documento:</strong> {usuario.documento}</p>
            <p><strong>Email:</strong> {usuario.email || "No registrado"}</p>
            <p><strong>Teléfono:</strong> {usuario.telefono || "No registrado"}</p>
            <p><strong>Dirección:</strong> {usuario.direccion || "No registrada"}</p>
            <p><strong>Género:</strong> {usuario.genero || "No registrado"}</p>
          </div>
        </div>
      </div>

      <div className="perfil-contenido">
        {/* ========================= */}
        {/* 3. ESTADÍSTICAS           */}
        {/* ========================= */}
        <div className="perfil-estadisticas-card">
          <h3>Estadísticas generales</h3>

          <div className="estadisticas-grid">
            <div className="stat-card">
              <h4>Asistencias</h4>
              <p className="stat-num">0</p>
            </div>

            <div className="stat-card">
              <h4>Inasistencias</h4>
              <p className="stat-num">0</p>
            </div>

            <div className="stat-card">
              <h4>Permisos</h4>
              <p className="stat-num">0</p>
            </div>

            <div className="stat-card">
              <h4>Retardos</h4>
              <p className="stat-num">0</p>
            </div>

            <div className="stat-card">
              <h4>Cumplimiento</h4>
              <p className="stat-num">0%</p>
            </div>
          </div>
        </div>
      </div>
        {/* ========================= */}
        {/* 4. HISTORIAL              */}
        {/* ========================= */}
        <div className="perfil-historial-card">
          <h3>Historial</h3>

          <div className="historial-grid">
            <div className="modulo-card">
              <h4>Asistencias</h4>
              <p>Historial de asistencias del colaborador.</p>
            </div>

            <div className="modulo-card">
              <h4>Permisos</h4>
              <p>Permisos solicitados y aprobados.</p>
            </div>

            <div className="modulo-card">
              <h4>Inasistencias</h4>
              <p>Registros de inasistencias.</p>
            </div>
          </div>
        </div>

      {/* ========================= */}
      {/* 5. MODAL DE EDICIÓN       */}
      {/* ========================= */}
      {editarColaborador && (
        <Colaborador
          onClose={() => setEditarColaborador(false)}
          onSave={(listaActualizada) => {
            const actualizado = listaActualizada.find(
              c => c.id === editarColaborador.id
            );

            localStorage.setItem("usuarioActual", JSON.stringify(actualizado));
            setUsuario(actualizado);
            setEditarColaborador(false);
          }}
          colaboradores={[usuario]}
          editing={editarColaborador}
        />
      )}

      <Footer />
    </div>
  );
};

export default Perfil;
