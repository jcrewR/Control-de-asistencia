import React from "react";
import { formatDateTime } from "./Utilidades";
import "./Reportes.css";

function ReportesCorrecciones({
  usuario,
  fechaCorreccion,
  setFechaCorreccion,
  correccionAreaId,
  setCorreccionAreaId,
  correccionColaboradorId,
  setCorreccionColaboradorId,
  areas,
  colaboradores,
  registrosCorreccion,
  abrirEdicionRegistro,
  eliminarRegistroAsistencia,
  registroEditando,
  setRegistroEditando,
  guardarEdicionRegistro
}) {

  const esOperario = usuario?.role === "Operario";

  // 🔒 Operario solo ve sus propios registros
  const registrosVisibles = esOperario
    ? registrosCorreccion.filter(r => String(r.collaboratorId) === String(usuario.id))
    : registrosCorreccion;

  // 🔒 Operario solo ve su propio nombre en el filtro
  const colaboradoresVisibles = esOperario
    ? colaboradores.filter(c => String(c.id) === String(usuario.id))
    : colaboradores.filter(c =>
        correccionAreaId ? String(c.areaId ?? "") === String(correccionAreaId) : true
      );

  return (
    <>
      {/* ============================
          FILTROS
      ============================ */}
      <div className="barra-filtros">

        <label>
          Fecha (día a corregir)
          <input
            type="date"
            value={fechaCorreccion}
            onChange={(e) => setFechaCorreccion(e.target.value)}
          />
        </label>

        <label>
          Área
          <select
            value={correccionAreaId}
            onChange={(e) => {
              setCorreccionAreaId(e.target.value);
              setCorreccionColaboradorId("");
            }}
            disabled={esOperario} // 🔒 Operario no puede cambiar área
          >
            <option value="">Todas</option>
            {areas.map((a) => (
              <option key={a.id} value={String(a.id)}>
                {a.title}
              </option>
            ))}
          </select>
        </label>

        <label>
          Colaborador
          <select
            value={correccionColaboradorId}
            onChange={(e) => setCorreccionColaboradorId(e.target.value)}
            disabled={esOperario} // 🔒 Operario no puede cambiar colaborador
          >
            <option value="">Todos</option>
            {colaboradoresVisibles.map((c) => (
              <option key={c.id} value={String(c.id)}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

      </div>

      {/* ============================
          TABLA DE REGISTROS
      ============================ */}
      <section className="detalle-reporte">
        <h2>Registros de asistencia para corrección</h2>

        {registrosVisibles.length === 0 ? (
          <p className="vacio">
            No hay registros de asistencia que coincidan con los filtros seleccionados.
          </p>
        ) : (
          <table className="tabla-reportes">
            <thead>
              <tr>
                <th>Colaborador</th>
                <th>Área</th>
                <th>Tipo</th>
                <th>Fecha/Hora</th>
                <th>Motivo</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {registrosVisibles.map((e) => {
                const col = colaboradores.find((c) => String(c.id) === String(e.collaboratorId));
                const area = areas.find((a) => String(a.id) === String(e.areaId));

                return (
                  <tr key={e.id}>
                    <td>{col?.name || e.collaboratorName || "Sin nombre"}</td>
                    <td>{area?.title || "Sin área"}</td>
                    <td>{e.type}</td>
                    <td>{formatDateTime(e.timestamp)}</td>
                    <td>{e.reason || ""}</td>

                    <td>
                      {/* ============================
                          ACCIONES SEGÚN ROL
                      ============================ */}
                      {esOperario ? (
                        <span style={{ opacity: 0.6 }}>Sin permisos</span>
                      ) : (
                        <div className="botones-tabla">
                          <button
                            className="botón-seleccionar"
                            onClick={() => abrirEdicionRegistro(e)}
                          >
                            Editar
                          </button>

                          <button
                            className="botón-eliminar"
                            onClick={() => eliminarRegistroAsistencia(e.id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>

      {/* ============================
          MODAL DE EDICIÓN
      ============================ */}
      {registroEditando && !esOperario && (
        <div className="modal-overlay">
          <div className="modal-content">

            <div className="header-inasistensia">
              <h3>Editar registro de asistencia</h3>
              <button
                className="modal-close"
                onClick={() => setRegistroEditando(null)}
              >
                &times;
              </button>
            </div>

            <div className="modal-body">

              <p>
                <strong>Colaborador:</strong>{" "}
                {registroEditando.collaboratorName ||
                  colaboradores.find((c) => String(c.id) === String(registroEditando.collaboratorId))?.name ||
                  "Sin nombre"}
              </p>

              <label>
                Tipo de evento
                <select
                  value={registroEditando.type}
                  onChange={(e) =>
                    setRegistroEditando((prev) => ({
                      ...prev,
                      type: e.target.value,
                    }))
                  }
                >
                  <option value="Entrada">Entrada</option>
                  <option value="Salida">Salida</option>
                  <option value="inasistencia">Inasistencia</option>
                </select>
              </label>

              <label>
                Fecha
                <input
                  type="date"
                  value={registroEditando.fechaLocal}
                  onChange={(e) =>
                    setRegistroEditando((prev) => ({
                      ...prev,
                      fechaLocal: e.target.value,
                    }))
                  }
                />
              </label>

              <label>
                Hora
                <input
                  type="time"
                  value={registroEditando.horaLocal}
                  onChange={(e) =>
                    setRegistroEditando((prev) => ({
                      ...prev,
                      horaLocal: e.target.value,
                    }))
                  }
                />
              </label>

              <label>
                Motivo (opcional)
                <textarea
                  value={registroEditando.reason || ""}
                  onChange={(e) =>
                    setRegistroEditando((prev) => ({
                      ...prev,
                      reason: e.target.value,
                    }))
                  }
                />
              </label>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-cancel"
                  onClick={() => setRegistroEditando(null)}
                >
                  Cancelar
                </button>

                <button
                  type="button"
                  className="btn btn-save"
                  onClick={guardarEdicionRegistro}
                >
                  Guardar cambios
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ReportesCorrecciones;

