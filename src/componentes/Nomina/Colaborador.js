import React, { useState } from "react";
import "./Colaborador.css";

function Colaborador({ onClose, onSave, colaboradores, editing }) {

  const [name, setName] = useState(editing?.name || "");
  const [documento, setDocumento] = useState(editing?.documento || "");
  const [telefono, setTelefono] = useState(editing?.telefono || "");
  const [email, setEmail] = useState(editing?.email || "");
  const [direccion, setDireccion] = useState(editing?.direccion || "");
  const [role, setRole] = useState(editing?.role || "");
  const [genero, setGenero] = useState(editing?.genero || "");
  const [photo, setPhoto] = useState(editing?.photo || null);

  function handlePhoto(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  }

  function save() {
    if (!name.trim() || !documento.trim()) {
      alert("Nombre y documento son obligatorios");
      return;
    }

    // === 1. Crear colaborador ===
    const nuevo = {
      id: editing?.id ?? Date.now(),
      name,
      documento,
      telefono,
      email,
      direccion,
      role,
      genero,
      photo,

      // LOGIN AUTOMÁTICO
      usuario: documento,
      password: documento,
      debeCambiarPassword: editing ? editing.debeCambiarPassword : true
    };

    let updated = [];

    if (editing && editing.id) {
      // === EDICIÓN ===
      updated = colaboradores.map(c =>
        c.id === editing.id ? nuevo : c
      );
    } else {
      // === CREACIÓN ===
      updated = Array.isArray(colaboradores)
        ? [...colaboradores, nuevo]
        : [nuevo];

      // === 2. Crear perfil correctamente ===
      const perfiles = JSON.parse(localStorage.getItem("perfiles")) || [];

      const nuevoPerfil = {
        id: nuevo.id,
        rol: nuevo.role,
        permisos: []
      };

      // === 3. Asignar permisos según rol ===
      if (nuevo.role === "Operario") {
        nuevoPerfil.permisos = [
          "perfil",
          "novedades",
          "reportes_asistencias"
        ];
      }

      if (nuevo.role === "Supervisor") {
        nuevoPerfil.permisos = [
          "perfil",
          "novedades",
          "reportes_asistencias",
          "nomina",
          "turnos",
          "areas"
        ];
      }

      if (nuevo.role === "Administrador") {
        nuevoPerfil.permisos = [
          "perfil",
          "novedades",
          "reportes_asistencias",
          "colaboradores",
          "areas",
          "turnos",
          "nomina",
          "dashboard",
          "configuracion"
        ];
      }

      // === 4. Guardar perfil ===
      localStorage.setItem("perfiles", JSON.stringify([...perfiles, nuevoPerfil]));
    }

    console.log("Colaboradores actualizados:", updated);

    onSave(updated);
    onClose();
  }

  return (
    <div className="modal-overlay">
      <div className="modal-window">

        <header className="modal-header">
          <h3>{editing && editing.id ? "Editar colaborador" : "Agregar colaborador"}</h3>
          <button className="close-btn" onClick={onClose}>Cerrar</button>
        </header>

        <div className="modal-body">

          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Ej: Juan Pérez"
          />

          <input
            value={documento}
            onChange={e => setDocumento(e.target.value)}
            placeholder="Número de documento"
            disabled={!!editing}
          />

          <input
            value={telefono}
            onChange={e => setTelefono(e.target.value)}
            placeholder="Ej: 3104567890"
          />

          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="correo@ejemplo.com"
          />

          <input
            value={direccion}
            onChange={e => setDireccion(e.target.value)}
            placeholder="Dirección de residencia"
          />

          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="">Seleccionar rol</option>
            <option value="Administrador">Administrador</option>
            <option value="Supervisor">Supervisor</option>
            <option value="Operario">Operario</option>
          </select>

          <select value={genero} onChange={e => setGenero(e.target.value)}>
            <option value="">Seleccionar género</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
            <option value="Otro">Otro</option>
          </select>

          <label>Foto del colaborador</label>
          <input type="file" accept="image/*" onChange={handlePhoto} />

          {photo && (
            <img src={photo} className="preview-photo" alt="Foto previa" />
          )}
        </div>

        <footer className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancelar</button>
          <button className="btn-primary" onClick={save}>Guardar</button>
        </footer>

      </div>
    </div>
  );
}

export default Colaborador;
