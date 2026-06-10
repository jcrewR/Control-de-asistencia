import React, { useEffect, useMemo, useState } from "react";
import Header from "../Header/Header";
import { jsPDF } from "jspdf";
import * as XLSX from "xlsx";
import "./Reportes.css";
import { saveAs } from "file-saver";

function getData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function uid() {
  return Date.now() + "-" + Math.random().toString(16).slice(2);
}

function formatDateTime(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return iso;
  }
}

function buildExcelBlob(tableRows, columns, fileName) {
  const wsData = [columns.map((c) => c.header), ...tableRows.map((r) => columns.map((c) => r[c.key] ?? ""))];
  const ws = XLSX.utils.aoa_to_sheet(wsData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Reporte");
  const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  const blob = new Blob([wbout], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8",
  });
  saveAs(blob, fileName);
}

function buildPdfPrint(title, columns, rows) {
  const doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });

  const marginX = 24;
  let y = 40;
  doc.setFontSize(14);
  doc.text(title, marginX, y);

  y += 18;

  doc.setFontSize(10);
  const colHeaders = columns.map((c) => c.header);
  doc.text(colHeaders.join(" | "), marginX, y);
  y += 14;

  const maxLines = 260;
  const safeRows = rows.slice(0, maxLines);

  for (let i = 0; i < safeRows.length; i++) {
    const r = safeRows[i];
    const line = columns.map((c) => String(r[c.key] ?? "")).join(" | ");
    doc.text(line, marginX, y);
    y += 12;

    if (y > 560) break;
  }

  if (rows.length > maxLines) {
    doc.setFontSize(10);
    doc.text(`... (se muestran ${maxLines} de ${rows.length} filas)`, marginX, 560);
  }

  return doc;
}

function Reportes() {
  const [areas, setAreas] = useState(() => getData("areas", []));
  const [colaboradores, setColaboradores] = useState(() => getData("colaboradores", []));
  const [attendanceLog, setAttendanceLog] = useState(() => getData("attendanceLog", []));
  const [novedades, setNovedades] = useState(() => getData("novedades", []));

  const [tipoReporte, setTipoReporte] = useState("novedades"); // novedades | asistencia
  const [areaId, setAreaId] = useState("");
  const [colaboradorId, setColaboradorId] = useState("");

  const [query, setQuery] = useState(""); // búsqueda rápida por área/colaborador

  const [reporteSeleccionadoId, setReporteSeleccionadoId] = useState(null);

  const [reportes, setReportes] = useState(() => getData("reportes", []));

  useEffect(() => {
    setAreas(getData("areas", []));
    setColaboradores(getData("colaboradores", []));
    setAttendanceLog(getData("attendanceLog", []));
    setNovedades(getData("novedades", []));
    setReportes(getData("reportes", []));
  }, []);

  const areaById = useMemo(() => {
    const map = new Map();
    areas.forEach((a) => map.set(String(a.id), a));
    return map;
  }, [areas]);

  const colaboradorById = useMemo(() => {
    const map = new Map();
    colaboradores.forEach((c) => map.set(String(c.id), c));
    return map;
  }, [colaboradores]);

  const colaboradorOptions = useMemo(() => {
    const list = colaboradores;
    if (!areaId) return list;
    return list.filter((c) => String(c.areaId ?? "") === String(areaId));
  }, [colaboradores, areaId]);

  // =========================
  // Generación de snapshot
  // =========================
  const construirFiltradoDatos = () => {
    const filtroArea = areaId ? String(areaId) : null;
    const filtroCol = colaboradorId ? String(colaboradorId) : null;

    // Asistencia
    if (tipoReporte === "asistencia") {
      // filtroÁrea/filtroCol ya existen en el cierre superior (filtroArea/filtroCol)
      const filas = attendanceLog
        .filter((e) => {
          if (filtroArea && String(e.areaId ?? "") !== filtroArea) return false;
          if (filtroCol && String(e.collaboratorId ?? "") !== filtroCol) return false;
          return true;
        })
        .map((e) => ({
          colaborador: e.collaboratorName || colaboradorById.get(String(e.collaboratorId))?.name || "",
          area: areaById.get(String(e.areaId ?? ""))?.title || "Sin área",
          tipo: e.type,
          fecha: formatDateTime(e.timestamp),
          motivo: e.reason || "",
        }));

      return {
        columns: [
          { key: "colaborador", header: "Colaborador" },
          { key: "area", header: "Área" },
          { key: "tipo", header: "Tipo" },
          { key: "fecha", header: "Fecha" },
          { key: "motivo", header: "Motivo" },
        ],
        filas,
      };
    }

    // Novedades
    const filas = novedades
      .filter((n) => {
        if (filtroCol && String(n.colaboradorId ?? "") !== filtroCol) return false;
        if (filtroArea) {
          const col = colaboradorById.get(String(n.colaboradorId ?? ""));
          const aId = col?.areaId ?? null;
          if (String(aId ?? "") !== filtroArea) return false;
        }
        return true;
      })
      .map((n) => {
        const col = colaboradorById.get(String(n.colaboradorId ?? ""));
        const a = areaById.get(String(col?.areaId ?? ""));
        return {
          colaborador: col?.name || "",
          area: a?.title || "Sin área",
          tipo: n.tipo,
          descripcion: n.descripcion,
          estado: n.estado,
          fecha: formatDateTime(n.fechaRegistro || n.fechaRegistroISO || n.createdAt || ""),
        };
      });

    return {
      columns: [
        { key: "colaborador", header: "Colaborador" },
        { key: "area", header: "Área" },
        { key: "tipo", header: "Tipo" },
        { key: "descripcion", header: "Descripción" },
        { key: "estado", header: "Estado" },
        { key: "fecha", header: "Fecha" },
      ],
      filas,
    };
  };

  const crearReporte = () => {
    const { columns, filas } = construirFiltradoDatos();

    const nombreArea = areaId ? areaById.get(String(areaId))?.title || "" : "Todas las áreas";
    const nombreCol = colaboradorId ? colaboradorById.get(String(colaboradorId))?.name || "" : "Todos los colaboradores";


    const titulo = `${tipoReporte === "novedades" ? "Novedades" : "Asistencia"} | ${nombreArea} | ${nombreCol}`;

    const nuevo = {
      id: uid(),
      titulo,
      tipo: tipoReporte,
      filtros: {
        areaId: areaId || null,
        colaboradorId: colaboradorId || null,
      },
      createdAt: new Date().toISOString(),
      snapshot: {
        columns,
        filas,
      },
    };

    const next = [nuevo, ...reportes];
    setReportes(next);
    setData("reportes", next);
    setReporteSeleccionadoId(nuevo.id);
  };

  const eliminarReporte = (id) => {
    if (!window.confirm("¿Eliminar este reporte?")) return;
    const next = reportes.filter((r) => r.id !== id);
    setReportes(next);
    setData("reportes", next);
    if (reporteSeleccionadoId === id) setReporteSeleccionadoId(null);
  };

  // =========================
  // Búsqueda de reportes creados
  // =========================
  const reportesFiltrados = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reportes.filter((r) => {
      if (areaId && r.filtros?.areaId && String(r.filtros.areaId) !== String(areaId)) return false;
      if (colaboradorId && r.filtros?.colaboradorId && String(r.filtros.colaboradorId) !== String(colaboradorId)) return false;
      if (tipoReporte && r.tipo !== tipoReporte) return false;

      if (!q) return true;
      const texto = `${r.titulo} ${areaById.get(String(r.filtros?.areaId ?? ""))?.title || ""} ${colaboradorById.get(String(r.filtros?.colaboradorId ?? ""))?.name || ""}`.toLowerCase();
      return texto.includes(q);
    });
  }, [reportes, query, areaId, colaboraboradorId, tipoReporte, areaById, colaboradorById]);

  const reporteSeleccionado = useMemo(() => {
    return reportes.find((r) => r.id === reporteSeleccionadoId) || null;
  }, [reportes, reporteSeleccionadoId]);

  const exportarPdf = () => {
    if (!reporteSeleccionado) {
      alert("Selecciona un reporte para exportar.");
      return;
    }
    const { columns, filas } = reporteSeleccionado.snapshot;
    const doc = buildPdfPrint(reporteSeleccionado.titulo, columns, filas);
    doc.save(`${reporteSeleccionado.titulo}.pdf`.replace(/[/\\?%*:|"<>]/g, "-"));
  };

  const exportarExcel = () => {
    if (!reporteSeleccionado) {
      alert("Selecciona un reporte para exportar.");
      return;
    }
    const { columns, filas } = reporteSeleccionado.snapshot;
    const fileName = `${reporteSeleccionado.titulo}.xlsx`.replace(/[/\\?%*:|"<>]/g, "-");
    buildExcelBlob(filas, columns, fileName);
  };

  return (
    <div className="página-reportes">
      <Header active="reportes" />

      <main className="contenedor-áreas">
        <div className="encabezado-áreas">
          <h2>GESTIÓN / CONSULTA / REVISIÓN DE REPORTES</h2>
        </div>

        <div className="contenedor-reportes">
          <div className="barra-filtros">
            <label>
              Tipo de reporte
              <select value={tipoReporte} onChange={(e) => setTipoReporte(e.target.value)}>
                <option value="novedades">Novedades</option>
                <option value="asistencia">Asistencia (Entradas/Salidas)</option>
              </select>
            </label>

            <label>
              Área (opcional)
              <select value={areaId} onChange={(e) => {
                setAreaId(e.target.value);
                setColaboradorId("");
              }}>
                <option value="">Todas</option>
                {areas.map((a) => (
                  <option key={a.id} value={String(a.id)}>{a.title}</option>
                ))}
              </select>
            </label>

            <label>
              Colaborador (opcional)
              <select value={colaboradorId} onChange={(e) => setColaboradorId(e.target.value)}>
                <option value="">Todos</option>
                {colaboradorOptions.map((c) => (
                  <option key={c.id} value={String(c.id)}>{c.name}</option>
                ))}
              </select>
            </label>

            <label className="controles-mini">
              Búsqueda (por título)
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ej: Recepción / Juan / pendientes..." />
            </label>
          </div>

          <div className="acciones-reportes">
            <button className="botón-generar" onClick={crearReporte}>
              Generar reporte (guardar)
            </button>

            <button className="botón-exportar" onClick={exportarPdf}>
              Exportar PDF
            </button>

            <button className="botón-exportar" onClick={exportarExcel}>
              Exportar Excel
            </button>

            <button className="botón-eliminar" onClick={() => {
              if (!window.confirm("¿Eliminar TODOS los reportes guardados?")) return;
              localStorage.removeItem("reportes");
              setReportes([]);
              setReporteSeleccionadoId(null);
            }}>
              Borrar reportes
            </button>
          </div>

          {/* Lista de reportes (muestra si hay >1) */}
          <section className="lista-reportes">
            {reportesFiltrados.length === 0 ? (
              <p className="vacio">No hay reportes creados que coincidan con la búsqueda.</p>
            ) : (
              reportesFiltrados.map((r) => {
                const esSel = String(r.id) === String(reporteSeleccionadoId);
                return (
                  <div key={r.id} className="tarjeta-reporte">
                    <div style={{ flex: 1 }}>
                      <h3>{r.titulo}</h3>
                      <p><strong>Fecha:</strong> {formatDateTime(r.createdAt)}</p>
                      <p><strong>Filas:</strong> {r.snapshot?.filas?.length ?? 0}</p>
                      <p><strong>Tipo:</strong> {r.tipo}</p>
                    </div>
                    <div className="acciones-reportes" style={{ justifyContent: "flex-end", alignItems: "flex-start" }}>
                      <button
                        className="botón-seleccionar"
                        onClick={() => setReporteSeleccionadoId(r.id)}
                        style={{ opacity: esSel ? 1 : 0.95, border: esSel ? "2px solid #000000" : "2px solid transparent" }}
                      >
                        {esSel ? "Seleccionado" : "Seleccionar"}
                      </button>
                      <button className="botón-eliminar" onClick={() => eliminarReporte(r.id)}>
                        Eliminar
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </section>

          {/* Detalle del reporte seleccionado */}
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
                <p className="vacio">El reporte seleccionado no tiene filas para mostrar.</p>
              )}
              {reporteSeleccionado.snapshot?.filas?.length > 30 && (
                <p className="vacio">Mostrando 30 de {reporteSeleccionado.snapshot.filas.length} filas.</p>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default Reportes;

