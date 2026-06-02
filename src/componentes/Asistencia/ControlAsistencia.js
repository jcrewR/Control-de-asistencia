import React, { useState, useEffect } from "react";
import Header from "../Header/Header";
import "./ControlAsistencia.css";

function ControlAsistencia() {
  const [areas, setAreas] = useState([]);
  const [colaboradores, setColaboradores] = useState([]);
  const [attendanceLog, setAttendanceLog] = useState(() => {
    try {
      const raw = localStorage.getItem("attendanceLog");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });
  const [absenceModal, setAbsenceModal] = useState({ visible: false, collaborator: null });
  const [absenceReason, setAbsenceReason] = useState("");
  const [absenceSupport, setAbsenceSupport] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const rawAreas = localStorage.getItem("areas");
    const rawColabs = localStorage.getItem("colaboradores");
    setAreas(rawAreas ? JSON.parse(rawAreas) : []);
    setColaboradores(rawColabs ? JSON.parse(rawColabs) : []);
  }, []);

  useEffect(() => {
    localStorage.setItem("attendanceLog", JSON.stringify(attendanceLog));
  }, [attendanceLog]);

  const areasWithCollaborators = areas.map((area) => ({
    ...area,
    colaboradores: colaboradores.filter((c) => c.areaId === area.id),
  }));

  const unassignedCollaborators = colaboradores.filter(
    (c) => !areas.some((area) => area.id === c.areaId)
  );

  function showMessage(text) {
    setStatusMessage(text);
    setTimeout(() => setStatusMessage(""), 3000);
  }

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

    setAttendanceLog((prev) => [event, ...prev]);
    showMessage(`${type} registrada para ${collab.name}`);
  }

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

    setAttendanceLog((prev) => [absenceEvent, ...prev]);
    setAbsenceModal({ visible: false, collaborator: null });
    showMessage(`Inasistencia registrada para ${collab.name}`);
  }

  function closeModal() {
    setAbsenceModal({ visible: false, collaborator: null });
  }

  return (
    <div className="asistencia-page">
      <Header active="asistencia" />

      <main className="asistencia-container">
        <div className="asistencia-header">
          <div>
            <h2>Control de Asistencia</h2>
            <p>Visualiza las áreas y registra entrada, salida o inasistencia de cada colaborador.</p>
          </div>
        </div>

        {statusMessage && <div className="status-message">{statusMessage}</div>}

        {areasWithCollaborators.length === 0 ? (
          <div className="empty-state">
            <p>No hay áreas registradas todavía.</p>
            <p>Agrega áreas primero en el módulo de Áreas de Trabajo.</p>
          </div>
        ) : (
          <section className="asistencia-grid">
            {areasWithCollaborators.map((area) => (
              <article key={area.id} className="area-card">
                <div className="area-card-header">
                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.description || "Sin descripción"}</p>
                  </div>
                  <span className="area-count">{area.colaboradores.length} colaboradores</span>
                </div>

                {area.colaboradores.length === 0 ? (
                  <p className="empty-area">No hay colaboradores asignados aquí.</p>
                ) : (
                  <div className="collaborators-list">
                    {area.colaboradores.map((collab) => (
                      <div key={collab.id} className="collaborator-row">
                        <div className="collaborator-info">
                          <div className="collaborator-details">
                            <span className="collaborator-id">ID {collab.id}</span>
                            <strong>{collab.name}</strong>
                            {collab.role && <span className="collaborator-role">{collab.role}</span>}
                          </div>
                        </div>
                        <div className="attendance-buttons">
                          <button type="button" className="btn btn-entry" onClick={() => handleAttendance(collab, "Entrada")}>Entrada</button>
                          <button type="button" className="btn btn-exit" onClick={() => handleAttendance(collab, "Salida")}>Salida</button>
                          <button type="button" className="btn btn-absence" onClick={() => handleOpenAbsence(collab)}>Inasistencia</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </section>
        )}

        {unassignedCollaborators.length > 0 && (
          <section className="unassigned-section">
            <h3>Colaboradores sin área asignada</h3>
            <div className="collaborators-list">
              {unassignedCollaborators.map((collab) => (
                <div key={collab.id} className="collaborator-row">
                  <div className="collaborator-info">
                    <div className="collaborator-details">
                      <span className="collaborator-id">ID {collab.id}</span>
                      <strong>{collab.name}</strong>
                      {collab.role && <span className="collaborator-role">{collab.role}</span>}
                    </div>
                  </div>
                  <div className="attendance-buttons">
                    <button type="button" className="btn btn-entry" onClick={() => handleAttendance(collab, "Entrada")}>Entrada</button>
                    <button type="button" className="btn btn-exit" onClick={() => handleAttendance(collab, "Salida")}>Salida</button>
                    <button type="button" className="btn btn-absence" onClick={() => handleOpenAbsence(collab)}>Inasistencia</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {absenceModal.visible && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Registrar inasistencia</h3>
              <button className="modal-close" onClick={closeModal}>&times;</button>
            </div>
            <p>
              Colaborador: <strong>{absenceModal.collaborator.name}</strong>
            </p>
            <form className="absence-form" onSubmit={handleSubmitAbsence}>
              <label>
                Motivo de la inasistencia
                <textarea value={absenceReason} onChange={(e) => setAbsenceReason(e.target.value)} placeholder="Describe el motivo" />
              </label>
              <label>
                Soporte (PDF)
                <input type="file" accept="application/pdf" onChange={handleSupportFile} />
              </label>
              {absenceSupport && <p className="support-file">Archivo seleccionado: {absenceSupport.name}</p>}
              <div className="modal-actions">
                <button type="button" className="btn btn-cancel" onClick={closeModal}>Cancelar</button>
                <button type="submit" className="btn btn-save">Guardar inasistencia</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ControlAsistencia;
