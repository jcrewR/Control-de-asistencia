import React, { useState, useEffect } from "react";
import Header from "../Header/Header";
import Fecha from "../Home/FechaHora";
import "./ControlAsistencia.css";

function ControlAsistencia() {
  const [colaboradores, setColaboradores] = useState([]);
  const [attendanceLog, setAttendanceLog] = useState(() => {
    try {
      const raw = localStorage.getItem("attendanceLog");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [absenceModal, setAbsenceModal] = useState({ visible: false, collaborator: null });
  const [absenceReason, setAbsenceReason] = useState("");
  const [absenceSupport, setAbsenceSupport] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [tab, setTab] = useState("entradas");

  // ============================
  // CARGAR COLABORADORES
  // ============================
  useEffect(() => {
    const rawColabs = localStorage.getItem("colaboradores");
    setColaboradores(rawColabs ? JSON.parse(rawColabs) : []);
  }, []);

  // ============================
  // GUARDAR LOG EN LOCALSTORAGE
  // ============================
  useEffect(() => {
    localStorage.setItem("attendanceLog", JSON.stringify(attendanceLog));
  }, [attendanceLog]);

  // ============================
  // FILTROS DEL DÍA
  // ============================
  const entradasHoy = attendanceLog.filter(e => e.type === "Entrada");
  const salidasHoy = attendanceLog.filter(e => e.type === "Salida");
  const inasistenciasHoy = attendanceLog.filter(e => e.type === "inasistencia");

  // ============================
  // CLASIFICACIÓN DE COLABORADORES
  // ============================
  const colaboradoresEntradaPendiente = colaboradores
    .filter(c => !entradasHoy.some(e => e.collaboratorId === c.id))
    .filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const colaboradoresSalidaPendiente = colaboradores
    .filter(c => entradasHoy.some(e => e.collaboratorId === c.id))
    .filter(c => !salidasHoy.some(e => e.collaboratorId === c.id))
    .filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const colaboradoresInasistentes = colaboradores
    .filter(c => inasistenciasHoy.some(e => e.collaboratorId === c.id))
    .filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  // ============================
  // MENSAJES
  // ============================
  function showMessage(text) {
    setStatusMessage(text);
    setTimeout(() => setStatusMessage(""), 3000);
  }

  // ============================
  // REGISTRO DE ASISTENCIA
  // ============================
  function handleAttendance(collab, type) {
    const event = {
      id: Date.now(),
      collaboratorId: collab.id,
      collaboratorName: collab.name,
      areaId: collab.areaId,
      type,
      timestamp: new Date().toISOString(),
      reason: null,
      supportName: null,
    };

    setAttendanceLog(prev => [event, ...prev]);
    showMessage(`${type} registrada para ${collab.name}`);
  }

  // ============================
  // MODAL DE INASISTENCIA
  // ============================
  function handleOpenAbsence(collab) {
    setAbsenceModal({ visible: true, collaborator: collab });
    setAbsenceReason("");
    setAbsenceSupport(null);
  }

  function handleSupportFile(event) {
    const file = event.target.files[0];
    if (!file) {
      setAbsenceSupport(null);
      return;
    }
    if (file.type !== "application/pdf") {
      setAbsenceSupport(null);
      showMessage("El soporte debe ser un archivo PDF.");
      return;
    }
    setAbsenceSupport(file);
  }

  function handleSubmitAbsence(event) {
    event.preventDefault();

    if (!absenceReason.trim()) {
      showMessage("Ingresa un motivo para la inasistencia.");
      return;
    }

    if (!absenceSupport) {
      showMessage("Selecciona un archivo PDF como soporte.");
      return;
    }

    const collab = absenceModal.collaborator;

    const absenceEvent = {
      id: Date.now(),
      collaboratorId: collab.id,
      collaboratorName: collab.name,
      areaId: collab.areaId,
      type: "inasistencia",
      timestamp: new Date().toISOString(),
      reason: absenceReason.trim(),
      supportName: absenceSupport.name,
    };

    setAttendanceLog(prev => [absenceEvent, ...prev]);
    setAbsenceModal({ visible: false, collaborator: null });
    showMessage(`Inasistencia registrada para ${collab.name}`);
  }

  function closeModal() {
    setAbsenceModal({ visible: false, collaborator: null });
  }

  // ============================
  // RENDER
  // ============================
  return (
    <div className="asistencia-page">
      <Header active="asistencia" />

      <main className="asistencia-container">

        <div className="asistencia-header">
          <h2>CONTROL DE ASISTENCIA</h2>
          <p>Registra entradas, salidas e inasistencias de forma organizada.</p>
        </div>

        <div className="search-container">
          <input
            type="text"
            className="input-busqueda"
            placeholder="Buscar colaborador..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="tabs-asistencia">
          <button className={tab === "entradas" ? "active" : ""} onClick={() => setTab("entradas")}>
            Entradas
          </button>
          <button className={tab === "salidas" ? "active" : ""} onClick={() => setTab("salidas")}>
            Salidas
          </button>
          <button className={tab === "inasistencias" ? "active" : ""} onClick={() => setTab("inasistencias")}>
            Inasistencias
          </button>
        </div>

        <Fecha />

        {statusMessage && <div className="status-message">{statusMessage}</div>}

        {/* ============================
            SECCIÓN 1: ENTRADAS
        ============================ */}
        {tab === "entradas" && (
          <section className="asistencia-section">
            <h3>Registrar Entradas</h3>

            {colaboradoresEntradaPendiente.length === 0 ? (
              <p className="empty-state">Todos los colaboradores ya registraron entrada.</p>
            ) : (
              colaboradoresEntradaPendiente.map(collab => (
                <div key={collab.id} className="collaborator-row">
                  <div className="collaborator-info">

                    {/* FOTO O AVATAR */}
                    {collab.photo ? (
                      <img src={collab.photo} className="collaborator-photo" alt={collab.name} />
                    ) : (
                      <div className="avatar-placeholder">
                        <span className="avatar-icon">👤</span>
                      </div>
                    )}

                    <div className="collaborator-details">
                      <strong>{collab.name}</strong>
                      <span>ID {collab.id}</span>
                    </div>
                  </div>

                  <div className="attendance-buttons">
                    <button className="btn btn-entry" onClick={() => handleAttendance(collab, "Entrada")}>
                      Registrar Entrada
                    </button>

                    <button className="btn btn-ausente" onClick={() => handleOpenAbsence(collab)}>
                      Inasistencia
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* ============================
            SECCIÓN 2: SALIDAS
        ============================ */}
        {tab === "salidas" && (
          <section className="asistencia-section">
            <h3>Registrar Salidas</h3>

            {colaboradoresSalidaPendiente.length === 0 ? (
              <p className="empty-state">No hay colaboradores pendientes por salida.</p>
            ) : (
              colaboradoresSalidaPendiente.map(collab => (
                <div key={collab.id} className="collaborator-row">
                  <div className="collaborator-info">

                    {collab.photo ? (
                      <img src={collab.photo} className="collaborator-photo" alt={collab.name} />
                    ) : (
                      <div className="avatar-placeholder">
                        <span className="avatar-icon">👤</span>
                      </div>
                    )}

                    <div className="collaborator-details">
                      <strong>{collab.name}</strong>
                      <span>ID {collab.id}</span>
                    </div>
                  </div>

                  <div className="attendance-buttons">
                    <button className="btn btn-exit" onClick={() => handleAttendance(collab, "Salida")}>
                      Registrar Salida
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* ============================
            SECCIÓN 3: INASISTENCIAS
        ============================ */}
        {tab === "inasistencias" && (
          <section className="asistencia-section">
            <h3>Inasistencias Registradas</h3>

            {colaboradoresInasistentes.length === 0 ? (
              <p className="empty-state">No hay inasistencias registradas hoy.</p>
            ) : (
              colaboradoresInasistentes.map(collab => (
                <div key={collab.id} className="collaborator-row">
                  <div className="collaborator-info">

                    {collab.photo ? (
                      <img src={collab.photo} className="collaborator-photo" alt={collab.name} />
                    ) : (
                      <div className="avatar-placeholder">
                        <span className="avatar-icon">👤</span>
                      </div>
                    )}

                    <div className="collaborator-details">
                      <strong>{collab.name}</strong>
                      <span>ID {collab.id}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

      </main>

      {/* MODAL DE INASISTENCIA */}
      {absenceModal.visible && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="header-inasistensia">
              <h3>Registrar inasistencia</h3>
              <button className="modal-close" onClick={closeModal}>&times;</button>
            </div>
            <p>
              Colaborador: <strong>{absenceModal.collaborator.name}</strong>
            </p>
            <div className="cuerpo-formulario">
              <form className="ausente-form" onSubmit={handleSubmitAbsence}>
                <label>
                  Motivo de la inasistencia
                  <textarea
                    value={absenceReason}
                    onChange={(e) => setAbsenceReason(e.target.value)}
                    placeholder="Describe el motivo"
                  />
                </label>

                <label>
                  Soporte (PDF)
                  <input type="file" accept="application/pdf" onChange={handleSupportFile} />
                </label>

                {absenceSupport && (
                  <p className="support-file">Archivo seleccionado: {absenceSupport.name}</p>
                )}

                <div className="modal-actions">
                  <button type="button" className="btn btn-cancel" onClick={closeModal}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-save">
                    Guardar inasistencia
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ControlAsistencia;
