import React, { useMemo, useState, useEffect } from "react";
import "./Nomina.css";

/*
  ============================================================
  COMPONENTE: NominaColaboradores
  ------------------------------------------------------------
  Este componente maneja:
  ✔ Visualización de tarjetas de colaboradores
  ✔ Búsqueda
  ✔ Mostrar rol, área y turno
  ✔ Lógica de turnos (carga, asignación, herencia)
  ✔ Lógica de áreas (solo lectura)
  ============================================================
*/

function NominaColaboradores({
  colaboradores,
  setColaboradores,
  areas,
  getAreaName,
  setModalColaborador,
  setConfirmDelete
}) {

  // ============================================================
  // 🔹 BUSCADOR
  // ============================================================
  const [search, setSearch] = useState("");

  const colaboradoresFiltrados = colaboradores.filter(
    (c) =>
      (c.name || "").toLowerCase().includes(search.toLowerCase()) ||
      String(c.documento || "").includes(search)
  );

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
  // 🔹 CARGA DE ASIGNACIONES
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

  // Obtener turno real del colaborador (directo o por área)
  const getTurnoIdColaborador = (colaborador) => {
    return (
      turnoAsignadoColaborador[colaborador.id] ||
      turnoAsignadoArea[colaborador.areaId] ||
      null
    );
  };

  // Obtener nombre del turno
  const getTurnoName = (id) => {
    const turno = turnoById.get(String(id));
    return turno ? turno.nombreTurno : null;
  };

  // ============================================================
  // 🔹 GUARDAR CAMBIOS EN LOCALSTORAGE
  // ============================================================
  useEffect(() => {
    localStorage.setItem("turnos", JSON.stringify(turnos));
  }, [turnos]);

  useEffect(() => {
    localStorage.setItem(
      "turnoAsignadoColaborador",
      JSON.stringify(turnoAsignadoColaborador)
    );
  }, [turnoAsignadoColaborador]);

  useEffect(() => {
    localStorage.setItem(
      "turnoAsignadoArea",
      JSON.stringify(turnoAsignadoArea)
    );
  }, [turnoAsignadoArea]);

  // ============================================================
  // 🔹 RENDER
  // ============================================================
  return (
    <section className="colaborador-area">

      {/* ENCABEZADO */}
      <div className="encabezado-bloque">
        <h2>Colaboradores</h2>
        <div className="botones-arriba">
        <button
          className="btn-primary"
          onClick={() => setModalColaborador(null)}
        >
          Agregar colaborador
        </button>
      </div>
      </div>
      {/* BUSCADOR */}
      <input
        className="input-busqueda"
        placeholder="Buscar por nombre o documento"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* TARJETAS */}
      <div className="grid-colaboradores">
        {colaboradoresFiltrados.map((c) => {
          const turnoId = getTurnoIdColaborador(c);
          const turnoNombre = getTurnoName(turnoId);

          return (
            <div key={c.id} className="card-colaborador">

              {/* AVATAR */}
              <div className="avatar">
                {c.photo ? (
                  <img src={c.photo} alt={c.name} />
                ) : (
                  <span>
                    {(c.name || "")
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                )}
              </div>

              {/* INFO */}
              <h3>{c.name}</h3>
              <p>Documento: {c.documento}</p>
              <p>Rol: {c.role || "Sin rol asignado"}</p>
              <p>Turno: {turnoNombre || "Sin turno asignado"}</p>
              <p>Área: {getAreaName(c.areaId)}</p>

              {/* ACCIONES */}
              <div className="acciones-supervisor">
                <button
                  className="btn-editar"
                  onClick={() => setModalColaborador(c)}
                >
                  Editar
                </button>

                <button
                  className="btn-eliminar"
                  onClick={() =>
                    setConfirmDelete({ type: "colaborador", id: c.id })
                  }
                >
                  Eliminar
                </button>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}

export default NominaColaboradores;
