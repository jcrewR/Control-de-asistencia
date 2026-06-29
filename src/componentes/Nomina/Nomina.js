import React, { useState, useEffect } from "react";
import Header from "../Header/Header";
import Footer from "../Header/Footer";
import NominaColaboradores from "./NominaColaboradores";
import Colaborador from "./Colaborador";
import Area from "./Area";
import NominaTurnos from "./Turnos";

import "./Nomina.css";

function Nomina() {

  // ============================================================
  // 🔹 CARGA DE COLABORADORES
  // ============================================================
  const [colaboradores, setColaboradores] = useState(() => {
    try {
      const raw = localStorage.getItem("colaboradores");
      if (!raw) return [];

      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error("colaboradores no es array");

      const ok = parsed.every(
        (c) =>
          c &&
          (c.id !== undefined && c.id !== null) &&
          ((c.documento || "").trim() || (c.name || "").trim())
      );
      if (!ok) throw new Error("colaboradores con estructura inválida");

      return parsed;
    } catch {
      localStorage.removeItem("colaboradores");
      return [];
    }
  });

  // ============================================================
  // 🔹 CARGA DE ÁREAS
  // ============================================================
  const [areas, setAreas] = useState(() => {
    try {
      const raw = localStorage.getItem("areas");
      if (!raw) return [];

      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error("areas no es array");

      const ok = parsed.every(
        (a) =>
          a &&
          (a.id !== undefined && a.id !== null) &&
          (a.nombre || "").trim()
      );
      if (!ok) throw new Error("areas con estructura inválida");

      return parsed.map((a) => ({
        ...a,
        color: a.color || "#3b82f6",
      }));
    } catch {
      localStorage.removeItem("areas");
      return [];
    }
  });

  // ============================================================
  // 🔹 PESTAÑAS INTERNAS
  // ============================================================
  const [tab, setTab] = useState("colaboradores");

  const [searchArea, setSearchArea] = useState("");

  const [modalColaborador, setModalColaborador] = useState(false);
  const [modalArea, setModalArea] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState(null);

  // ============================================================
  // 🔹 GUARDAR CAMBIOS EN LOCALSTORAGE
  // ============================================================
  useEffect(() => {
    localStorage.setItem("colaboradores", JSON.stringify(colaboradores));
  }, [colaboradores]);

  useEffect(() => {
    localStorage.setItem("areas", JSON.stringify(areas));
  }, [areas]);

  // ============================================================
  // 🔹 UTILIDADES DE ÁREAS
  // ============================================================
  function getAreaName(id) {
    const areaId = id === null || id === undefined ? id : String(id);
    const a = areas.find((x) => String(x.id) === areaId);
    return a ? a.nombre : "Sin asignar";
  }

  function getAreaStats(areaId) {
    const miembros = colaboradores.filter((c) => c.areaId === areaId);

    return {
      total: miembros.length,
      hombres: miembros.filter((c) => c.genero === "Masculino").length,
      mujeres: miembros.filter((c) => c.genero === "Femenino").length,
      otros: miembros.filter((c) => c.genero === "Otro").length,
      miembros
    };
  }

  // ============================================================
  // 🔹 ASIGNAR / QUITAR COLABORADOR DE ÁREA
  // ============================================================
  function asignarColaborador(areaId, colaboradorId) {
    setColaboradores(prev =>
      prev.map(c =>
        c.id === colaboradorId ? { ...c, areaId } : c
      )
    );
  }

  function quitarColaborador(colaboradorId) {
    setColaboradores(prev =>
      prev.map(c =>
        c.id === colaboradorId ? { ...c, areaId: null } : c
      )
    );
  }

  // ============================================================
  // 🔹 FILTRO DE ÁREAS
  // ============================================================
  const areasFiltradas = areas.filter((a) =>
    (a.nombre || "").toLowerCase().includes(searchArea.toLowerCase())
  );

  // ============================================================
  // 🔹 ELIMINAR COLABORADOR O ÁREA
  // ============================================================
  function eliminarElemento() {
    if (!confirmDelete) return;

    if (confirmDelete.type === "colaborador") {
      setColaboradores(colaboradores.filter((c) => c.id !== confirmDelete.id));
    }

    if (confirmDelete.type === "area") {
      setAreas(areas.filter((a) => a.id !== confirmDelete.id));

      setColaboradores(
        colaboradores.map((c) =>
          c.areaId === confirmDelete.id ? { ...c, areaId: null } : c
        )
      );
    }

    setConfirmDelete(null);
  }

  // ============================================================
  // 🔹 RENDER
  // ============================================================
  return (
    <div className="pagina-nomina">
      <Header active="nomina" />

      {/* ============================
          PESTAÑAS INTERNAS
      ============================ */}
      <div className="tabs-nomina">
        <button
          className={tab === "colaboradores" ? "active" : ""}
          onClick={() => setTab("colaboradores")}
        >
          Colaboradores
        </button>

        <button
          className={tab === "areas" ? "active" : ""}
          onClick={() => setTab("areas")}
        >
          Áreas de trabajo
        </button>

        <button
          className={tab === "turnos" ? "active" : ""}
          onClick={() => setTab("turnos")}
        >
          Turnos / Horarios
        </button>
      </div>

      <main className="nomina-contenedor">

        {/* ============================
            TAB: COLABORADORES
        ============================ */}
        {tab === "colaboradores" && (
          <NominaColaboradores
            colaboradores={colaboradores}
            setColaboradores={setColaboradores}
            areas={areas}
            getAreaName={getAreaName}
            setModalColaborador={setModalColaborador}
            setConfirmDelete={setConfirmDelete}
          />
        )}

        {/* ============================
            TAB: ÁREAS
        ============================ */}
        {tab === "areas" && (
          <section className="colaborador-area">
            <div className="encabezado-bloque">
              <h2>Áreas de trabajo</h2>
              <button
                className="btn-primary"
                onClick={() => setModalArea(null)}
              >
                Agregar área
              </button>
            </div>

            <input
              className="input-busqueda"
              placeholder="Buscar área"
              value={searchArea}
              onChange={(e) => setSearchArea(e.target.value)}
            />

            <div className="grid-areas">
              {areasFiltradas.map((a) => {
                const stats = getAreaStats(a.id);

                return (
                  <div key={a.id} className="card-area">
                    <h3 style={{ color: a.color || "#3b82f6" }}>{a.nombre}</h3>

                    <p><strong>Responsable:</strong> {a.responsable || "No asignado"}</p>

                    <p><strong>Total colaboradores:</strong> {stats.total}</p>
                    <p>
                      Hombres: {stats.hombres} | Mujeres: {stats.mujeres} | Otros: {stats.otros}
                    </p>

                    <p><strong>Integrantes:</strong></p>
                    <ul>
                      {stats.miembros.length === 0 && <li>Sin integrantes</li>}
                      {stats.miembros.map((c) => (
                        <li key={c.id}>
                          {c.name}
                          <button
                            className="btn-eliminar-mini"
                            onClick={() => quitarColaborador(c.id)}
                          >
                            Quitar
                          </button>
                        </li>
                      ))}
                    </ul>

                    {/* SELECT PARA ASIGNAR COLABORADORES */}
                    <select
                      className="asignacion"
                      onChange={(e) => {
                        if (e.target.value) {
                          asignarColaborador(a.id, Number(e.target.value));
                          e.target.value = "";
                        }
                      }}
                    >
                      <option value="">Asignar colaborador...</option>

                      {colaboradores
                        .filter(c => !c.areaId)
                        .map(c => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                    </select>

                    <div className="acciones-supervisor">
                      <button
                        className="btn-editar"
                        onClick={() => setModalArea(a)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn-eliminar"
                        onClick={() =>
                          setConfirmDelete({ type: "area", id: a.id })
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
        )}

        {/* ============================
            TAB: TURNOS / HORARIOS
        ============================ */}
        {tab === "turnos" && (
          <section className="colaborador-area">
            <NominaTurnos />
          </section>
        )}

      </main>

      {/* ============================
          MODALES
      ============================ */}
      {modalColaborador !== false && (
        <Colaborador
          onClose={() => setModalColaborador(false)}
          onSave={setColaboradores}
          colaboradores={colaboradores}
          editing={modalColaborador}
        />
      )}

      {modalArea !== false && (
        <Area
          onClose={() => setModalArea(false)}
          onSave={setAreas}
          areas={areas}
          editing={modalArea}
        />
      )}

      {confirmDelete && (
        <div className="modal-confirm">
          <div className="confirm-box">
            <p>¿Seguro que deseas eliminar este elemento?</p>
            <div className="seguro">
              <button onClick={() => setConfirmDelete(null)}>Cancelar</button>
              <button onClick={eliminarElemento}>Eliminar</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Nomina;
