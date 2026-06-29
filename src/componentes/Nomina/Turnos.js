import React, { useState, useEffect, useMemo, useRef } from "react";
import "./Turnos.css";

function Turnos() {

  // ============================================================
  // 🔹 CARGA DE ÁREAS
  // ============================================================
  const [areas, setAreas] = useState(() => {
    try {
      const raw = localStorage.getItem("areas");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // ============================================================
  // 🔹 CARGA DE COLABORADORES
  // ============================================================
  const [colaboradores, setColaboradores] = useState(() => {
    try {
      const raw = localStorage.getItem("colaboradores");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // ============================================================
  // 🔹 CARGA DE TURNOS
  // ============================================================
  const [turnos, setTurnos] = useState(() => {
    try {
      const raw = localStorage.getItem("turnos");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // ============================================================
  // 🔹 ASIGNACIÓN DE TURNOS
  // ============================================================
  const [turnoAsignadoColaborador, setTurnoAsignadoColaborador] = useState(() => {
    try {
      const raw = localStorage.getItem("turnoAsignadoColaborador");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [turnoAsignadoArea, setTurnoAsignadoArea] = useState(() => {
    try {
      const raw = localStorage.getItem("turnoAsignadoArea");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // ============================================================
  // 🔹 MAPA DE TURNOS POR ID
  // ============================================================
  const turnoById = useMemo(() => {
    const map = new Map();
    turnos.forEach((t) => map.set(String(t.id), t));
    return map;
  }, [turnos]);

  // ============================================================
  // 🔹 FUNCIONES UTILITARIAS
  // ============================================================

  const getAreaName = (id) => {
    const a = areas.find((x) => String(x.id) === String(id));
    return a ? a.nombre : "Sin asignar";
  };

  const getTurnoName = (id) => {
    const turno = turnoById.get(String(id));
    return turno ? turno.nombreTurno : "Sin turno";
  };

  const obtenerTurnoParaColaborador = (colaborador) => {
    return (
      turnoAsignadoColaborador[colaborador.id] ||
      turnoAsignadoArea[colaborador.areaId] ||
      null
    );
  };

  // ============================================================
  // 🔹 MODALES
  // ============================================================
  const [modalTurno, setModalTurno] = useState(false);
  const [editingTurno, setEditingTurno] = useState(null);

  const abrirModalNuevo = () => {
    setEditingTurno(null);
    setModalTurno(true);
  };

  const abrirModalEditar = (turno) => {
    setEditingTurno(turno);
    setModalTurno(true);
  };

  const asignacionRef = useRef(null);

  const irAAsignacion = () => {
    asignacionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // ============================================================
  // 🔹 FORMULARIO DE TURNOS
  // ============================================================
  const [nombreTurno, setNombreTurno] = useState("");
  const [areaIdTurno, setAreaIdTurno] = useState("");
  const [horaEntrada, setHoraEntrada] = useState("");
  const [horaSalida, setHoraSalida] = useState("");
  const [toleranciaMinutos, setToleranciaMinutos] = useState(10);
  const [tipoTurno, setTipoTurno] = useState("Fijo");
  const [dias, setDias] = useState("L-M-M-J-V");
  const [descanso, setDescanso] = useState("S-D");
  const [activo, setActivo] = useState(true);

  // ============================================================
  // 🔹 GUARDAR CAMBIOS EN LOCALSTORAGE
  // ============================================================
  useEffect(() => {
    localStorage.setItem("turnos", JSON.stringify(turnos));
  }, [turnos]);

  useEffect(() => {
    localStorage.setItem("turnoAsignadoColaborador", JSON.stringify(turnoAsignadoColaborador));
  }, [turnoAsignadoColaborador]);

  useEffect(() => {
    localStorage.setItem("turnoAsignadoArea", JSON.stringify(turnoAsignadoArea));
  }, [turnoAsignadoArea]);

  // ============================================================
  // 🔹 GUARDAR / EDITAR TURNO
  // ============================================================
  const guardarTurno = () => {
    if (!nombreTurno.trim()) return alert("El turno debe tener un nombre");

    const nuevoTurno = {
      id: editingTurno ? editingTurno.id : Date.now(),
      nombreTurno,
      areaIdTurno,
      horaEntrada,
      horaSalida,
      toleranciaMinutos,
      tipoTurno,
      dias,
      descanso,
      activo
    };

    if (editingTurno) {
      setTurnos(turnos.map((t) => (t.id === editingTurno.id ? nuevoTurno : t)));
    } else {
      setTurnos([...turnos, nuevoTurno]);
    }

    setModalTurno(false);
    setEditingTurno(null);
  };

  // ============================================================
  // 🔹 ASIGNAR TURNOS
  // ============================================================
  const asignarTurnoAColaborador = (colaboradorId, turnoId) => {
    setTurnoAsignadoColaborador((prev) => ({
      ...prev,
      [colaboradorId]: turnoId
    }));
  };

  const asignarTurnoAArea = (areaId, turnoId) => {
    setTurnoAsignadoArea((prev) => ({
      ...prev,
      [areaId]: turnoId
    }));
  };

  // ============================================================
  // 🔹 ELIMINAR TURNO
  // ============================================================
  const eliminarTurno = (id) => {
    setTurnos(turnos.filter((t) => t.id !== id));

    const nuevasCol = { ...turnoAsignadoColaborador };
    const nuevasArea = { ...turnoAsignadoArea };

    Object.keys(nuevasCol).forEach((key) => {
      if (nuevasCol[key] === id) delete nuevasCol[key];
    });

    Object.keys(nuevasArea).forEach((key) => {
      if (nuevasArea[key] === id) delete nuevasArea[key];
    });

    setTurnoAsignadoColaborador(nuevasCol);
    setTurnoAsignadoArea(nuevasArea);
  };

  // ============================================================
  // 🔹 RENDER
  // ============================================================
  return (
    <div className="turnos-contenedor">

      {/* ENCABEZADO */}
      <div className="encabezado-bloque">
        <h2>Turnos / Horarios</h2>

        <div style={{ display: "flex", gap: "12px" }}>
          <button className="btn-primary" onClick={abrirModalNuevo}>
            Nuevo turno
          </button>

          <button className="btn-primary" onClick={irAAsignacion}>
            Asignación de turnos
          </button>
        </div>
      </div>

      {/* LISTA DE TURNOS */}
      <div className="grid-areas">
        {turnos.length === 0 ? (
          <p>No hay turnos creados aún.</p>
        ) : (
          turnos.map((t) => (
            <div key={t.id} className="card-area">
              <h3>{t.nombreTurno}</h3>

              <p><strong>Área:</strong> {t.areaIdTurno ? getAreaName(t.areaIdTurno) : "Todas"}</p>
              <p><strong>Horario:</strong> {t.horaEntrada} - {t.horaSalida}</p>
              <p><strong>Tolerancia:</strong> {t.toleranciaMinutos} min</p>
              <p><strong>Días:</strong> {t.dias}</p>
              <p><strong>Descanso:</strong> {t.descanso}</p>
              <p><strong>Tipo:</strong> {t.tipoTurno}</p>
              <p><strong>Activo:</strong> {t.activo ? "Sí" : "No"}</p>

              <div className="acciones-supervisor">
                <button className="btn-editar" onClick={() => abrirModalEditar(t)}>
                  Editar
                </button>
                <button className="btn-eliminar" onClick={() => eliminarTurno(t.id)}>
                  Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* SECCIÓN DE ASIGNACIÓN */}
      <div ref={asignacionRef} style={{ marginTop: "40px" }}>
        <h2>Asignación de turnos</h2>

        {/* POR ÁREA */}
        <div className="card-area" style={{ marginTop: "20px" }}>
          <h3>Asignar turnos por área</h3>

          <ul>
            {areas.map((a) => (
              <li key={a.id}>
                <span>{a.nombre}</span>
                <select
                  value={turnoAsignadoArea[String(a.id)] || ""}
                  onChange={(e) => asignarTurnoAArea(a.id, e.target.value || null)}
                >
                  <option value="">Sin turno</option>
                  {turnos.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nombreTurno}
                    </option>
                  ))}
                </select>
              </li>
            ))}
          </ul>
        </div>

        {/* POR COLABORADOR */}
        <div className="card-area" style={{ marginTop: "20px" }}>
          <h3>Asignar turnos por colaborador</h3>

          <ul>
            {colaboradores.map((c) => {
              const turnoActualId = obtenerTurnoParaColaborador(c);
              const turnoActual = turnoById.get(String(turnoActualId));

              return (
                <li key={c.id}>
                  <div style={{ flex: 1 }}>
                    <strong>{c.name}</strong>{" "}
                    <span style={{ fontSize: "0.85rem", color: "#4a5568" }}>
                      ({getAreaName(c.areaId)})
                    </span>
                    <br />
                    <span style={{ fontSize: "0.85rem", color: "#4a5568" }}>
                      Turno actual: {turnoActual ? turnoActual.nombreTurno : "Sin turno"}
                    </span>
                  </div>

                  <select
                    value={turnoAsignadoColaborador[String(c.id)] || ""}
                    onChange={(e) =>
                      asignarTurnoAColaborador(c.id, e.target.value || null)
                    }
                  >
                    <option value="">Hereda de área / sin turno</option>
                    {turnos.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.nombreTurno}
                      </option>
                    ))}
                  </select>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* MODAL */}
      {modalTurno && (
        <div className="modal-overlay">
          <div className="modal-content">

            <div className="header-inasistensia">
              <h3>{editingTurno ? "Editar turno" : "Nuevo turno"}</h3>
              <button className="modal-close" onClick={() => setModalTurno(false)}>
                &times;
              </button>
            </div>

            <div className="modal-body">

              <label>
                Nombre del turno
                <input
                  type="text"
                  value={nombreTurno}
                  onChange={(e) => setNombreTurno(e.target.value)}
                />
              </label>

              <label>
                Área (opcional)
                <select
                  value={areaIdTurno}
                  onChange={(e) => setAreaIdTurno(e.target.value)}
                >
                  <option value="">Todas</option>
                  {areas.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nombre}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Hora entrada
                <input
                  type="time"
                  value={horaEntrada}
                  onChange={(e) => setHoraEntrada(e.target.value)}
                />
              </label>

              <label>
                Hora salida
                <input
                  type="time"
                  value={horaSalida}
                  onChange={(e) => setHoraSalida(e.target.value)}
                />
              </label>

              <label>
                Tolerancia (minutos)
                <input
                  type="number"
                  value={toleranciaMinutos}
                  onChange={(e) => setToleranciaMinutos(e.target.value)}
                />
              </label>

              <label>
                Días (ej: L-M-M-J-V)
                <input
                  type="text"
                  value={dias}
                  onChange={(e) => setDias(e.target.value)}
                />
              </label>

              <label>
                Descanso (ej: S-D)
                <input
                  type="text"
                  value={descanso}
                  onChange={(e) => setDescanso(e.target.value)}
                />
              </label>

              <label>
                Tipo de turno
                <select
                  value={tipoTurno}
                  onChange={(e) => setTipoTurno(e.target.value)}
                >
                  <option value="Fijo">Fijo</option>
                  <option value="Rotativo">Rotativo</option>
                  <option value="Nocturno">Nocturno</option>
                </select>
              </label>

              <label style={{ marginTop: "10px" }}>
                <input
                  type="checkbox"
                  checked={activo}
                  onChange={(e) => setActivo(e.target.checked)}
                />{" "}
                Turno activo
              </label>

              <div className="modal-actions">
                <button className="btn-editar" onClick={guardarTurno}>
                  Guardar
                </button>
                <button className="btn-eliminar" onClick={() => setModalTurno(false)}>
                  Cancelar
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Turnos;
