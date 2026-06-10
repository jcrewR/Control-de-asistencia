import React, { useState, useEffect } from "react";
import Header from "../Header/Header";
import ColaboradorForm from "./Colaborador";
import "./Nomina.css";

function Nomina() {

  const [colaboradores, setColaboradores] = useState(() => {
    try {
      const raw = localStorage.getItem("colaboradores");
      return raw ? JSON.parse(raw) : [
        { id: 1, name: "María López", role: "Administrativa", areaId: 2 },
        { id: 2, name: "Juan Pérez", role: "Recepcionista", areaId: 1 },
      ];
    } catch (e) {
      return [];
    }
  });

  const [areas] = useState(() => {
    try {
      const raw = localStorage.getItem("areas");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ visible: false, collaborator: null });
  const [searchTerm, setSearchTerm] = useState("");
  const [name, setName] = useState("");
  const [documento, setDocumento] = useState("");
  const [role, setRole] = useState("");
  const [genero, setGenero] = useState("");
  const [areaId, setAreaId] = useState(areas.length ? String(areas[0].id) : "");
  const [photo, setPhoto] = useState(null);

  function resetForm() {
    setName("");
    setDocumento("");
    setRole("");
    setGenero("");
    setAreaId(areas.length ? String(areas[0].id) : "");
    setPhoto(null);
    setEditingId(null);
    setShowForm(false);
  }

  function handlePhotoChange(e) {
    const file = e.target.files[0];
    if (!file) {
      setPhoto(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  }

  function getInitials(text) {
    return text
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");
  }

  useEffect(() => {
    localStorage.setItem("colaboradores", JSON.stringify(colaboradores));
  }, [colaboradores]);

  useEffect(() => {
    localStorage.setItem("areas", JSON.stringify(areas));
  }, [areas]);

  function handleFormFieldChange(field, value) {
    if (field === "documento") setDocumento(value);
    if (field === "name") setName(value);
    if (field === "role") setRole(value);
    if (field === "genero") setGenero(value);
    if (field === "areaId") setAreaId(value);
  }

  function addColaborador(e) {
    e.preventDefault();
    if (!name.trim() || !documento.trim()) {
      window.alert("Debes completar el nombre y el documento.");
      return;
    }

    const documentNumber = documento.trim();
    const duplicate = colaboradores.some(
      (c) => String(c.id) === documentNumber && String(c.id) !== String(editingId)
    );

    if (duplicate) {
      window.alert("Ya existe un colaborador con ese documento.");
      return;
    }

    const collaboratorPayload = {
      id: documentNumber,
      documento: documentNumber,
      name: name.trim(),
      role: role.trim(),
      genero:genero.trim(),
      areaId: areaId ? Number(areaId) : null,
      photo,
    };

    if (editingId) {
      const updated = colaboradores.map((c) =>
        String(c.id) === String(editingId) ? { ...c, ...collaboratorPayload } : c
      );
      setColaboradores(updated);
    } else {
      setColaboradores([collaboratorPayload, ...colaboradores]);
    }

    resetForm();
  }

  function removeColaborador(id, name) {
    setDeleteModal({ visible: true, collaborator: { id, name } });
  }

  function confirmRemove() {
    const updated = colaboradores.filter((c) => String(c.id) !== String(deleteModal.collaborator.id));
    setColaboradores(updated);
    setDeleteModal({ visible: false, collaborator: null });
  }

  function cancelDelete() {
    setDeleteModal({ visible: false, collaborator: null });
  }

  function areaName(id) {
    const a = areas.find(x => x.id === id);
    return a ? a.title : "Sin asignar";
  }

  function handleEditColaborador(colaborador) {
    setShowForm(true);
    setEditingId(colaborador.id);
    setName(colaborador.name);
    setDocumento(colaborador.documento ?? String(colaborador.id));
    setRole(colaborador.role);
    setGenero(colaborador.genero || "");
    setAreaId(colaborador.areaId != null ? String(colaborador.areaId) : areas.length ? String(areas[0].id) : "");
    setPhoto(colaborador.photo || null);
  }

  const colaboradoresFiltrados = colaboradores.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    String(c.documento || c.id).includes(searchTerm)
  );

  return (
    <div className="página-nómina">
      <Header active="nomina" />

      <main className="contenedor-áreas">
        <div className="encabezado-áreas">
          <h2>COLABORADORES</h2>
          <div>
            <button className="botón botón-agregar" onClick={() => (showForm ? resetForm() : setShowForm(true))}>
              {showForm ? "Cancelar" : editingId ? "Editar colaborador" : "Agregar colaborador"}
            </button>
          </div>
        </div>

        {showForm && (
          <div className="superposición-modal">
            <div className="ventana-modal">
              <div className="encabezado-modal">
                <h3>{editingId ? "Editar colaborador" : "Agregar colaborador"}</h3>
                <button className="cerrar-modal" onClick={resetForm}>&times;</button>
              </div>
              <ColaboradorForm
                colaborador={{ documento, name, role, genero, areaId, photo }}
                areas={areas}
                onChange={handleFormFieldChange}
                onPhotoChange={handlePhotoChange}
                onSubmit={addColaborador}
                onCancel={resetForm}
                isEditing={Boolean(editingId)}
              />
            </div>
          </div>
        )}

        <div className="contenedor-búsqueda">
          <input
            type="text"
            className="barra-búsqueda"
            placeholder="Buscar por nombre o documento..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <section className="cuadrícula-áreas">
          {colaboradoresFiltrados.length === 0 && <p className="vacío">No hay colaboradores registrados.</p>}
          {colaboradoresFiltrados.map((c) => (
            <article key={c.id} className="tarjeta-área">
              <div className="tarjeta-avatar">
                {c.photo ? (
                  <img src={c.photo} alt={c.name} />
                ) : (
                  <div className="marcador-avatar">{getInitials(c.name)}</div>
                )}
              </div>

              <div className="contenido-tarjeta">
                <h3>{c.name}</h3>
                <p className="meta">{c.role}</p>
                <p className="meta">
                  Documento: <strong>{c.documento ?? c.id}</strong>
                </p>
                <p className="meta">
                  Área: <strong>{areaName(c.areaId)}</strong>
                </p>
              </div>

              <div className="acciones-tarjeta">
                <button className="botón botón-editar" onClick={() => handleEditColaborador(c)}>
                  Editar
                </button>
                <button className="botón botón-eliminar" onClick={() => removeColaborador(c.id, c.name)}>
                  Eliminar
                </button>
              </div>
            </article>
          ))}
        </section>

        {deleteModal.visible && (
          <div className="superposición-modal">
            <div className="modal-confirmación">
              <div className="encabezado-modal">
                <h3>Eliminar colaborador</h3>
                <button className="cerrar-modal" onClick={cancelDelete}>&times;</button>
              </div>
              <p>¿Deseas eliminar a <strong>{deleteModal.collaborator.name}</strong>?</p>
              <div className="acciones-modal">
                <button className="botón botón-cancelar" onClick={cancelDelete}>Cancelar</button>
                <button className="botón botón-eliminar" onClick={confirmRemove}>Eliminar</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Nomina;