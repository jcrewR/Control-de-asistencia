import React, { useState } from "react";
import "./Colaborador.css"; // usa los mismos estilos del modal

function ModalArea({ onClose, onSave, areas, editing }) {

  const [nombre, setNombre] = useState(editing?.nombre || "");
  const [descripcion, setDescripcion] = useState(editing?.descripcion || "");
  const [responsable, setResponsable] = useState(editing?.responsable || "");
  const [color, setColor] = useState(editing?.color || "#3b82f6");

  function save() {
    if (!nombre.trim()) {
      alert("El nombre del área es obligatorio");
      return;
    }

    // ID único y estable
    const nuevaArea = {
      id: editing && editing.id ? editing.id : Date.now(),
      nombre,
      descripcion,
      responsable,
      color
    };

    let updated;

    // Solo edita si editing tiene un id válido
    if (editing && editing.id) {
      updated = areas.map(a =>
        a.id === editing.id ? nuevaArea : a
      );
    } else {
      updated = [...areas, nuevaArea];
    }

    console.log("Áreas actualizadas:", updated);

    onSave(updated);
    onClose();
  }

  return (
    <div className="modal-overlay">
      <div className="modal-window">

        <header className="modal-header">
          <h3>{editing && editing.id ? "Editar Área" : "Agregar Área"}</h3>
          <button className="close-btn" onClick={onClose}>Cerrar</button>
        </header>

        <div className="modal-body">

          <label>Nombre del área</label>
          <input
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            placeholder="Ej: Producción"
          />

          <label>Descripción</label>
          <textarea
            value={descripcion}
            onChange={e => setDescripcion(e.target.value)}
            placeholder="Describe brevemente el área"
          />

          <label>Responsable</label>
          <input
            value={responsable}
            onChange={e => setResponsable(e.target.value)}
            placeholder="Nombre del responsable"
          />

          <label>Color del área</label>
          <input
            type="color"
            value={color}
            onChange={e => setColor(e.target.value)}
            style={{ width: "50%", height: 42, padding: 0, border: "none", borderRadius: 30}}
          />

        </div>

        <footer className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancelar</button>
          <button className="btn-primary" onClick={save}>Guardar</button>
        </footer>

      </div>
    </div>
  );
}

export default ModalArea;
