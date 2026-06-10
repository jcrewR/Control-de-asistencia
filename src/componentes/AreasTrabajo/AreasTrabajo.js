import React, { useState } from "react";
import Header from "../Header/Header";
import "./AreasTrabajo.css";

const colorOptions = [
  { value: "#f1d1ab", label: "Ámbar" },
  { value: "#a7d5f6", label: "Azul" },
  { value: "#c1efd1", label: "Verde" },
  { value: "#edc4d5", label: "Rosa" },
  { value: "#f1edc4", label: "Mostaza" },
  { value: "#f1eff5f0", label: "Blanco" },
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
    <div className="página-áreas">
      <Header active="areas" />

      <main className="contenedor-áreas">
        <div className="encabezado-áreas">
          <h2>AREAS DE TRABAJO</h2>
          <div>
            <button className="botón botón-agregar" onClick={() => setShowForm(!showForm)}>{showForm ? "Cancelar" : "Agregar área"}</button>
          </div>
        </div>

        {showForm && (
          <form className="formulario-área" onSubmit={addArea}>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Nombre del área" />
            <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Descripción (opcional)" />
            <div className="selector-color">
              <span>Color de fondo</span>
              <div className="opciones-color">
                {colorOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={"opción-color" + (color === option.value ? " seleccionada" : "")}
                    style={{ backgroundColor: option.value }}
                    onClick={() => setColor(option.value)}
                  >
                    {color === option.value ? "✓" : ""}
                  </button>
                ))}
              </div>
            </div>
            <div className="acciones-formulario">
              <button type="submit" className="botón botón-guardar">{editingId ? "Actualizar" : "Guardar"}</button>
              <button type="button" className="botón botón-cancelar" onClick={resetForm}>Cancelar</button>
            </div>
          </form>
        )}

        <div className="contenedor-búsqueda">
          <input
            type="text"
            className="barra-búsqueda"
            placeholder="Buscar por nombre de área o colaborador..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <section className="cuadrícula-áreas">
          {areasFiltered.length === 0 && <p className="vacío">No hay áreas que coincidan con la búsqueda.</p>}
          {areasFiltered.map(area => {
            const assigned = colaboradores.filter(c => c.areaId === area.id);
            const available = colaboradores.filter(c => c.areaId !== area.id);
            return (
              <article key={area.id} className="tarjeta-área" style={{ backgroundColor: area.color || "#fff" }}>
                <div className="contenido-tarjeta">
                  <div className="encabezado-tarjeta-área">
                    <h3>{area.title}</h3>
                    <button className="botón botón-editar" type="button" onClick={() => editArea(area)}>Editar</button>
                  </div>
                  <p>{area.description}</p>
                  <p className="meta">Colaboradores asignados: {assigned.length}</p>
                  {assigned.length > 0 && (
                    <ul className="lista-asignados">
                      {assigned.map(a => (
                        <li key={a.id} className="elemento-asignado">
                          <span>{a.name}</span>
                          <button type="button" className="botón botón-cancelar pequeño" onClick={() => unassignCollaborator(a.id)}>
                            Quitar
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="acciones-tarjeta">
                  <select onChange={e => { if (e.target.value) assignCollaborator(area.id, e.target.value); e.target.value = ""; }}>
                    <option value="">Asignar colaborador...</option>
                    {available.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <button className="botón botón-eliminar" onClick={() => removeArea(area.id)}>Eliminar</button>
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
