import React from "react";
import { formatDateTime } from "./Utilidades";
import "./Exportar.css"

function ReportesExportar({
  rolUsuario, // 👈 nombre claro y en español
  reporteParaExportar, // 👈 nombre propio del módulo
  exportarReportePdf,
  exportarReporteExcel,
  setListaReportes,
  setIdReporteSeleccionado
}) {
  if (!reporteParaExportar) {
    return (
      <div className="exportar-card-vacio">
        <p className="vacio">
          Selecciona primero un reporte en la pestaña <strong>“Consultar reportes”</strong>.
        </p>
      </div>
    );
  }

  return (
    <div className="exportar-contenedor">

      {/* ============================
          ACCIONES DE EXPORTACIÓN
      ============================ */}
      <div className="exportar-card">
        <h2 className="exportar-titulo">Acciones disponibles</h2>

        <div className="exportar-acciones">

          <button className="btn-exportar pdf" onClick={exportarReportePdf}>
            📄 Exportar PDF
          </button>

          <button className="btn-exportar excel" onClick={exportarReporteExcel}>
            📊 Exportar Excel
          </button>

          {/* 🔒 Solo admin/supervisor pueden borrar todos */}
          {rolUsuario !== "operario" && (
            <button
              className="btn-eliminar-todo"
              onClick={() => {
                if (!window.confirm("¿Eliminar TODOS los reportes guardados?")) return;
                localStorage.removeItem("reportes");
                setListaReportes([]);
                setIdReporteSeleccionado(null);
              }}
            >
              🗑️ Borrar todos los reportes
            </button>
          )}
        </div>
      </div>

      {/* ============================
          DETALLE DEL REPORTE
      ============================ */}
      <div className="exportar-detalle-card">
        <h2 className="exportar-titulo">Reporte seleccionado</h2>

        <div className="exportar-detalle-info">
          <p>
            <span className="exportar-label">Título:</span> {reporteParaExportar.titulo}
          </p>

          <p>
            <span className="exportar-label">Creado:</span>{" "}
            {formatDateTime(reporteParaExportar.createdAt)}
          </p>

          <p>
            <span className="exportar-label">Filas:</span>{" "}
            {reporteParaExportar.snapshot?.filas?.length ?? 0}
          </p>
        </div>
      </div>

    </div>
  );
}

export default ReportesExportar;
