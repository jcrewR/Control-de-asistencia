import React from "react";
import { formatDateTime } from "./Utilidades";

function ReportesConsultar({
  rol, // 👈 NUEVO: recibimos el rol del usuario

  query,
  setQuery,
  areaId,
  setAreaId,
  colaboradorId,
  setColaboradorId,
  tipoReporte,
  setTipoReporte,
  fechaFiltroModo,
  setFechaFiltroModo,
  fechaExacta,
  setFechaExacta,
  fechaDesde,
  setFechaDesde,
  fechaHasta,
  setFechaHasta,
  areas,
  colaboradores,
  reportesFiltrados,
  reporteSeleccionado,
  setReporteSeleccionadoId,
  eliminarReporte
}) {

  // 🔒 Si es operario, solo puede ver sus propios reportes
  const reportesVisibles =
    rol === "operario"
      ? reportesFiltrados.filter(r => r.creadoPor === "usuarioActual") // debes marcar esto en tu backend o al guardar
      : reportesFiltrados;

  // 🔒 Si es operario, no puede elegir área ni colaborador
  const colaboradoresFiltrados =
    rol === "operario"
      ? colaboradores.filter(c => c.esUsuarioActual)
      : colaboradores.filter((c) =>
          areaId ? String(c.areaId ?? "") === String(areaId) : true
        );

  return (
    <>
      {/* ============================
          FILTROS AVANZADOS
      ============================ */}
      <div className="barra-filtros">

        {/* Búsqueda por texto */}
        <label className="controles-mini">
          Búsqueda (por título)
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ej: Recepción / Juan / pendientes..."
          />
        </label>

        {/* Tipo de reporte */}
        <label>
          Tipo
          <select
            value={tipoReporte}
            onChange={(e) => setTipoReporte(e.target.value)}
            disabled={rol === "operario"} // 🔒 Operario no cambia tipo
          >
            <option value="">Todos</option>
            <option value="novedades">Novedades</option>
            <option value="asistencia">Asistencia</option>
          </select>
        </label>

        {/* Área */}
        <label>
          Área
          <select
            value={areaId}
            onChange={(e) => {
              setAreaId(e.target.value);
              setColaboradorId("");
            }}
            disabled={rol === "operario"} // 🔒 Operario no elige área
          >
            <option value="">Todas</option>
            {areas.map((a) => (
              <option key={a.id} value={String(a.id)}>
                {a.title}
              </option>
            ))}
          </select>
        </label>

        {/* Colaborador */}
        <label>
          Colaborador
          <select
            value={colaboradorId}
            onChange={(e) => setColaboradorId(e.target.value)}
            disabled={rol === "operario"} // 🔒 Operario no elige colaborador
          >
            <option value="">Todos</option>
            {colaboradoresFiltrados.map((c) => (
              <option key={c.id} value={String(c.id)}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        {/* ============================
            FILTRO AVANZADO DE FECHAS
        ============================ */}
        <label>
          Filtro de fecha
          <select
            value={fechaFiltroModo}
            onChange={(e) => setFechaFiltroModo(e.target.value)}
          >
            <option value="todos">Todos</option>
            <option value="dia">Día específico</option>
            <option value="rango">Rango de fechas</option>
          </select>
        </label>

        {fechaFiltroModo === "dia" && (
          <label>
            Día
            <input
              type="date"
              value={fechaExacta}
              onChange={(e) => setFechaExacta(e.target.value)}
            />
          </label>
        )}

        {fechaFiltroModo === "rango" && (
          <>
            <label>
              Desde
              <input
                type="date"
                value={fechaDesde}
                onChange={(e) => setFechaDesde(e.target.value)}
              />
            </label>

            <label>
              Hasta
              <input
                type="date"
                value={fechaHasta}
                onChange={(e) => setFechaHasta(e.target.value)}
              />
            </label>
          </>
        )}
      </div>

      {/* ============================
          LISTA DE REPORTES
      ============================ */}
      <section className="lista-reportes">
        {reportesVisibles.length === 0 ? (
          <p className="vacio">No hay reportes que coincidan con los filtros.</p>
        ) : (
          reportesVisibles.map((r) => {
            const esSel = String(r.id) === String(reporteSeleccionado?.id);

            return (
              <div key={r.id} className="tarjeta-reporte">
                <div style={{ flex: 1 }}>
                  <h3>{r.titulo}</h3>
                  <p><strong>Fecha:</strong> {formatDateTime(r.createdAt)}</p>
                  <p><strong>Filas:</strong> {r.snapshot?.filas?.length ?? 0}</p>
                  <p><strong>Tipo:</strong> {r.tipo}</p>
                </div>

                <div className="acciones-reportes" style={{ justifyContent: "flex-end" }}>
                  <button
                    className="botón-seleccionar"
                    onClick={() => setReporteSeleccionadoId(r.id)}
                    style={{
                      opacity: esSel ? 1 : 0.95,
                      border: esSel ? "2px solid #000" : "2px solid transparent",
                    }}
                  >
                    {esSel ? "Seleccionado" : "Seleccionar"}
                  </button>

                  {/* 🔒 Solo admin/supervisor pueden eliminar */}
                  {rol !== "operario" && (
                    <button
                      className="botón-eliminar"
                      onClick={() => eliminarReporte(r.id)}
                    >
                      Eliminar
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* ============================
          DETALLE DEL REPORTE
      ============================ */}
      {reporteSeleccionado && (
        <section className="detalle-reporte">
          <h2>Detalle del reporte</h2>

          <p><strong>Título:</strong> {reporteSeleccionado.titulo}</p>
          <p><strong>Creado:</strong> {formatDateTime(reporteSeleccionado.createdAt)}</p>

          {reporteSeleccionado.snapshot?.filas?.length ? (
            <table className="tabla-reportes">
              <thead>
                <tr>
                  {reporteSeleccionado.snapshot.columns.map((c) => (
                    <th key={c.key}>{c.header}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {reporteSeleccionado.snapshot.filas.slice(0, 30).map((row, idx) => (
                  <tr key={idx}>
                    {reporteSeleccionado.snapshot.columns.map((c) => (
                      <td key={c.key}>{String(row[c.key] ?? "")}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="vacio">El reporte seleccionado no tiene filas.</p>
          )}

          {reporteSeleccionado.snapshot?.filas?.length > 30 && (
            <p className="vacio">
              Mostrando 30 de {reporteSeleccionado.snapshot.filas.length} filas.
            </p>
          )}
        </section>
      )}
    </>
  );
}

export default ReportesConsultar;
