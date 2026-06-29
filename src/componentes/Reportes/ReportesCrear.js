import React from "react";

function ReportesCrear({
  rol, // 👈 NUEVO: recibimos el rol del usuario

  tipoReporte,
  setTipoReporte,
  areaId,
  setAreaId,
  colaboradorId,
  setColaboradorId,
  fechaDesde,
  setFechaDesde,
  fechaHasta,
  setFechaHasta,
  areas,
  colaboradores,
  colaboradorOptions,
  crearReporte
}) {

  // 🔒 Si es operario, solo puede verse a sí mismo
  const colaboradorOptionsFiltrados =
    rol === "operario"
      ? colaboradorOptions.filter(c => c.esUsuarioActual) // debes marcar el usuario actual en tu backend o frontend
      : colaboradorOptions;

  return (
    <>
      <div className="barra-filtros">

        <label>
          Tipo de reporte
          <select
            value={tipoReporte}
            onChange={(e) => setTipoReporte(e.target.value)}
            disabled={rol === "operario"} // 🔒 Operario no cambia tipo
          >
            <option value="novedades">Novedades</option>
            <option value="asistencia">Asistencia (Entradas/Salidas)</option>
          </select>
        </label>

        <label>
          Área (opcional)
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

        <label>
          Colaborador (opcional)
          <select
            value={colaboradorId}
            onChange={(e) => setColaboradorId(e.target.value)}
            disabled={rol === "operario"} // 🔒 Operario no elige colaborador
          >
            <option value="">Todos</option>
            {colaboradorOptionsFiltrados.map((c) => (
              <option key={c.id} value={String(c.id)}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Fecha desde
          <input
            type="date"
            value={fechaDesde}
            onChange={(e) => setFechaDesde(e.target.value)}
          />
        </label>

        <label>
          Fecha hasta
          <input
            type="date"
            value={fechaHasta}
            onChange={(e) => setFechaHasta(e.target.value)}
          />
        </label>

      </div>

      <div className="acciones-reportes">
        <button className="botón-generar" onClick={crearReporte}>
          {rol === "operario"
            ? "Generar mi reporte"
            : "Generar y guardar reporte"}
        </button>
      </div>
    </>
  );
}

export default ReportesCrear;
