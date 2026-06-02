import React, { useState } from "react";
import Header from "../Header/Header";
import "./AreasTrabajo.css";

const colorOptions = [
  { value: "#f6ad55", label: "Ámbar" },
  { value: "#63b3ed", label: "Azul" },
  { value: "#9ae6b4", label: "Verde" },
  { value: "#f687b3", label: "Rosa" },
  { value: "#faf089", label: "Mostaza" },
];

function AreasTrabajo() {

  const [areas, setAreas] = useState(() => {
    try {
      const raw = localStorage.getItem("areas");
      return raw ? JSON.parse(raw) : [
        { id: 1, title: "Recepción", description: "Atención a visitantes y control de acceso.", color: "#63b3ed" },
        { id: 2, title: "Oficina", description: "Tareas administrativas y gestión interna.", color: "#9ae6b4" },
      ];
    } catch (e) {
      return [
        { id: 1, title: "Recepción", description: "Atención a visitantes y control de acceso.", color: "#63b3ed" },
        { id: 2, title: "Oficina", description: "Tareas administrativas y gestión interna.", color: "#9ae6b4" },
      ];
    }
  });

  const [colaboradores, setColaboradores] = useState(() => {
    try {
      const raw = localStorage.getItem("colaboradores");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(colorOptions[0].value);
  const [searchTerm, setSearchTerm] = useState("");

  function resetForm() {
    setTitle("");
    setDescription("");
    setColor(colorOptions[0].value);
    setEditingId(null);
    setShowForm(false);
  }

  function addArea(e) {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingId) {
      const updated = areas.map((area) =>
        area.id === editingId
          ? { ...area, title: title.trim(), description: description.trim(), color }
          : area
      );
      setAreas(updated);
      localStorage.setItem("areas", JSON.stringify(updated));
      resetForm();
      return;
    }

    const newArea = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      color,
    };
    const updated = [newArea, ...areas];
    setAreas(updated);
    localStorage.setItem("areas", JSON.stringify(updated));
    resetForm();
  }

  function removeArea(id) {
    const remaining = areas.filter(a => a.id !== id);
    // al eliminar un área, desasignar colaboradores que pertenecen a ella
    const updatedColabs = colaboradores.map((c) =>
      c.areaId === id ? { ...c, areaId: null } : c
    );
    setAreas(remaining);
    setColaboradores(updatedColabs);
    localStorage.setItem("areas", JSON.stringify(remaining));
    localStorage.setItem("colaboradores", JSON.stringify(updatedColabs));
  }

  function editArea(area) {
    setEditingId(area.id);
    setTitle(area.title);
    setDescription(area.description);
    setColor(area.color || colorOptions[0].value);
    setShowForm(true);
  }

  function unassignCollaborator(colaboradorId) {
    const updated = colaboradores.map((c) =>
      String(c.id) === String(colaboradorId) ? { ...c, areaId: null } : c
    );
    setColaboradores(updated);
    localStorage.setItem("colaboradores", JSON.stringify(updated));
  }

  // asignar colaborador a un área
  function assignCollaborator(areaId, colaboradorId) {
    const updated = colaboradores.map((c) =>
      String(c.id) === String(colaboradorId) ? { ...c, areaId } : c
    );
    setColaboradores(updated);
    localStorage.setItem("colaboradores", JSON.stringify(updated));
  }

  // Filtrar áreas por nombre y colaboradores por nombre
  const areasFiltered = searchTerm
    ? areas.filter(
        (area) =>
          area.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          colaboradores
            .filter((c) => c.areaId === area.id)
            .some((c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    : areas;

  return (
    <div className="areas-page">
      <Header active="areas" />

      <main className="areas-container">
        <div className="areas-header">
          <h2>Áreas de Trabajo</h2>
          <div>
            <button className="btn btn-add" onClick={() => setShowForm(!showForm)}>{showForm ? "Cancelar" : "Agregar área"}</button>
          </div>
        </div>

        {showForm && (
          <form className="area-form" onSubmit={addArea}>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Nombre del área" />
            <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Descripción (opcional)" />
            <div className="color-picker">
              <span>Color de fondo</span>
              <div className="color-options">
                {colorOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={"color-option" + (color === option.value ? " selected" : "")}
                    style={{ backgroundColor: option.value }}
                    onClick={() => setColor(option.value)}
                  >
                    {color === option.value ? "✓" : ""}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-save">{editingId ? "Actualizar" : "Guardar"}</button>
              <button type="button" className="btn btn-cancel" onClick={resetForm}>Cancelar</button>
            </div>
          </form>
        )}

        <div className="search-container">
          <input
            type="text"
            className="search-bar"
            placeholder="Buscar por nombre de área o colaborador..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <section className="areas-grid">
          {areasFiltered.length === 0 && <p className="empty">No hay áreas que coincidan con la búsqueda.</p>}
          {areasFiltered.map(area => {
            const assigned = colaboradores.filter(c => c.areaId === area.id);
            const available = colaboradores.filter(c => c.areaId !== area.id);
            return (
              <article key={area.id} className="area-card" style={{ backgroundColor: area.color || "#fff" }}>
                <div className="card-content">
                  <div className="area-card-header">
                    <h3>{area.title}</h3>
                    <button className="btn btn-edit" type="button" onClick={() => editArea(area)}>Editar</button>
                  </div>
                  <p>{area.description}</p>
                  <p className="meta">Colaboradores asignados: {assigned.length}</p>
                  {assigned.length > 0 && (
                    <ul className="assigned-list">
                      {assigned.map(a => (
                        <li key={a.id} className="assigned-item">
                          <span>{a.name}</span>
                          <button type="button" className="btn btn-cancel small" onClick={() => unassignCollaborator(a.id)}>
                            Quitar
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="card-actions">
                  <select onChange={e => { if (e.target.value) assignCollaborator(area.id, e.target.value); e.target.value = ""; }}>
                    <option value="">Asignar colaborador...</option>
                    {available.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <button className="btn btn-remove" onClick={() => removeArea(area.id)}>Eliminar</button>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}

export default AreasTrabajo;
