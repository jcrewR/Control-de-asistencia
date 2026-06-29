import React, { useEffect, useMemo, useState } from "react";
import Header from "../Header/Header";
import "./Reportes.css";

// Módulos hijos
import ReportesCrear from "./ReportesCrear";
import ReportesConsultar from "./ReportesConsultar";
import ReportesExportar from "./ReportesExportar";
import ReportesCorrecciones from "./ReportesCorrecciones";

// Helpers
import { jsPDF } from "jspdf";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

// =========================
// Helpers de almacenamiento
// =========================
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

export function formatDateTime(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return iso;
  }
}

// =========================
// Exportación Excel / PDF
// =========================
function buildExcelBlob(tableRows, columns, fileName) {
  const wsData = [
    columns.map((c) => c.header),
    ...tableRows.map((r) => columns.map((c) => r[c.key] ?? "")),
  ];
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

// =========================
// Componente principal
// =========================
function Reportes() {
  // Usuario actual (para permisos)
  const usuario = JSON.parse(localStorage.getItem("usuarioActual")) || null;

  // Datos base
  const [areas, setAreas] = useState(() => getData("areas", []));
  const [colaboradores, setColaboradores] = useState(() => getData("colaboradores", []));
  const [attendanceLog, setAttendanceLog] = useState(() => getData("attendanceLog", []));
  const [novedades, setNovedades] = useState(() => getData("novedades", []));
  const [reportes, setReportes] = useState(() => getData("reportes", []));

  // pestaña activa
  const [tab, setTab] = useState("crear");

  // filtros creación
  const [tipoReporte, setTipoReporte] = useState("novedades");
  const [areaId, setAreaId] = useState("");
  const [colaboradorId, setColaboradorId] = useState("");
  const [fechaDesde, setFechaDesde] = useState("");
  const [fechaHasta, setFechaHasta] = useState("");

  // filtros consulta
  const [query, setQuery] = useState("");
  const [fechaFiltroModo, setFechaFiltroModo] = useState("todos");
  const [fechaExacta, setFechaExacta] = useState("");

  // reporte seleccionado
  const [reporteSeleccionadoId, setReporteSeleccionadoId] = useState(null);

  // correcciones
  const [fechaCorreccion, setFechaCorreccion] = useState("");
  const [correccionAreaId, setCorreccionAreaId] = useState("");
  const [correccionColaboradorId, setCorreccionColaboradorId] = useState("");
  const [registroEditando, setRegistroEditando] = useState(null);

  // =========================
  // Memos
  // =========================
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
    if (!areaId) return colaboradores;
    return colaboradores.filter((c) => String(c.areaId ?? "") === String(areaId));
  }, [colaboradores, areaId]);

  // =========================
  // Construcción de datos para reporte
  // =========================
  const construirFiltradoDatos = () => {
    const filtroArea = areaId ? String(areaId) : null;
    const filtroCol = colaboradorId ? String(colaboradorId) : null;

    const filtrarPorRangoFechas = (iso) => {
      if (!fechaDesde && !fechaHasta) return true;
      const d = new Date(iso);
      if (fechaDesde) {
        const dDesde = new Date(fechaDesde);
        if (d < dDesde) return false;
      }
      if (fechaHasta) {
        const dHasta = new Date(fechaHasta);
        if (d > dHasta) return false;
      }
      return true;
    };

    // Asistencia
    if (tipoReporte === "asistencia") {
      const filas = attendanceLog
        .filter((e) => {
          if (filtroArea && String(e.areaId ?? "") !== filtroArea) return false;
          if (filtroCol && String(e.collaboratorId ?? "") !== filtroCol) return false;
          if (!filtrarPorRangoFechas(e.timestamp)) return false;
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
        if (n.fechaRegistro || n.fechaRegistroISO || n.createdAt) {
          const iso = n.fechaRegistro || n.fechaRegistroISO || n.createdAt;
          if (!filtrarPorRangoFechas(iso)) return false;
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

  // =========================
  // Crear reporte
  // =========================
  const crearReporte = () => {
    const { columns, filas } = construirFiltradoDatos();

    const nombreArea = areaId ? areaById.get(String(areaId))?.title || "" : "Todas las áreas";
    const nombreCol = colaboradorId ? colaboradorById.get(String(colaboradorId))?.name || "" : "Todos los colaboradores";

    const tituloBase = tipoReporte === "novedades" ? "Novedades" : "Asistencia";
    const rangoFechas =
      fechaDesde || fechaHasta
        ? ` | ${fechaDesde || "?"} → ${fechaHasta || "?"}`
        : "";

    const titulo = `${tituloBase} | ${nombreArea} | ${nombreCol}${rangoFechas}`;

    const nuevo = {
      id: uid(),
      titulo,
      tipo: tipoReporte,
      filtros: {
        areaId: areaId || null,
        colaboradorId: colaboradorId || null,
        fechaDesde: fechaDesde || null,
        fechaHasta: fechaHasta || null,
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
    setTab("consultar");
  };

  // =========================
  // Búsqueda de reportes creados
  // =========================
  const reportesFiltrados = useMemo(() => {
    const q = query.trim().toLowerCase();

    return reportes.filter((r) => {
      // tipo
      if (tipoReporte && r.tipo !== tipoReporte) return false;

      // área
      if (areaId && r.filtros?.areaId && String(r.filtros.areaId) !== String(areaId)) return false;

      // colaborador
      if (colaboradorId && r.filtros?.colaboradorId && String(r.filtros.colaboradorId) !== String(colaboradorId)) return false;

      // filtro de fecha
      if (fechaFiltroModo === "dia" && fechaExacta) {
        const d = new Date(r.createdAt).toISOString().slice(0, 10);
        if (d !== fechaExacta) return false;
      }

      if (fechaFiltroModo === "rango") {
        if (fechaDesde) {
          const d = new Date(r.createdAt);
          const dDesde = new Date(fechaDesde);
          if (d < dDesde) return false;
        }
        if (fechaHasta) {
          const d = new Date(r.createdAt);
          const dHasta = new Date(fechaHasta);
          if (d > dHasta) return false;
        }
      }

      // texto
      if (!q) return true;
      const texto = `${r.titulo}`.toLowerCase();
      return texto.includes(q);
    });
  }, [
    reportes,
    query,
    areaId,
    colaboradorId,
    tipoReporte,
    fechaFiltroModo,
    fechaExacta,
    fechaDesde,
    fechaHasta,
  ]);

  const reporteSeleccionado = useMemo(() => {
    return reportes.find((r) => r.id === reporteSeleccionadoId) || null;
  }, [reportes, reporteSeleccionadoId]);

  // =========================
  // Exportar
  // =========================
  const exportarPdf = () => {
    if (!reporteSeleccionado) return alert("Selecciona un reporte.");
    const { columns, filas } = reporteSeleccionado.snapshot;
    const doc = buildPdfPrint(reporteSeleccionado.titulo, columns, filas);
    doc.save(`${reporteSeleccionado.titulo}.pdf`.replace(/[/\\?%*:|"<>]/g, "-"));
  };

  const exportarExcel = () => {
    if (!reporteSeleccionado) return alert("Selecciona un reporte.");
    const { columns, filas } = reporteSeleccionado.snapshot;
    const fileName = `${reporteSeleccionado.titulo}.xlsx`.replace(/[/\\?%*:|"<>]/g, "-");
    buildExcelBlob(filas, columns, fileName);
  };

  // =========================
  // Correcciones
  // =========================
  const registrosCorreccion = useMemo(() => {
    return attendanceLog.filter((e) => {
      if (fechaCorreccion) {
        const d = new Date(e.timestamp);
        const dFiltro = new Date(fechaCorreccion);
        if (
          d.getFullYear() !== dFiltro.getFullYear() ||
          d.getMonth() !== dFiltro.getMonth() ||
          d.getDate() !== dFiltro.getDate()
        ) {
          return false;
        }
      }
      if (correccionAreaId && String(e.areaId ?? "") !== String(correccionAreaId)) return false;
      if (correccionColaboradorId && String(e.collaboratorId ?? "") !== String(correccionColaboradorId)) return false;
      return true;
    });
  }, [attendanceLog, fechaCorreccion, correccionAreaId, correccionColaboradorId]);

  const abrirEdicionRegistro = (registro) => {
    setRegistroEditando({
      ...registro,
      fechaLocal: new Date(registro.timestamp).toISOString().slice(0, 10),
      horaLocal: new Date(registro.timestamp).toTimeString().slice(0, 5),
    });
  };

  const guardarEdicionRegistro = () => {
    if (!registroEditando) return;

    const { id, fechaLocal, horaLocal, type, reason } = registroEditando;

    const nuevaFechaHoraISO = (() => {
      try {
        const [year, month, day] = fechaLocal.split("-");
        const [hour, minute] = horaLocal.split(":");
        const d = new Date();
        d.setFullYear(Number(year));
        d.setMonth(Number(month) - 1);
        d.setDate(Number(day));
        d.setHours(Number(hour));
        d.setMinutes(Number(minute));
        d.setSeconds(0);
        d.setMilliseconds(0);
        return d.toISOString();
      } catch {
        return registroEditando.timestamp;
      }
    })();

    const next = attendanceLog.map((e) => {
      if (e.id !== id) return e;
      return {
        ...e,
        type,
        reason: reason || null,
        timestamp: nuevaFechaHoraISO,
      };
    });

    setAttendanceLog(next);
    setData("attendanceLog", next);
    setRegistroEditando(null);
    alert("Registro actualizado correctamente.");
  };

  const eliminarRegistroAsistencia = (id) => {
    if (!window.confirm("¿Eliminar este registro de asistencia?")) return;
    const next = attendanceLog.filter((e) => e.id !== id);
    setAttendanceLog(next);
    setData("attendanceLog", next);
  };

  // =========================
  // Render
  // =========================
  return (
    <div className="página-reportes">
      <Header active="reportes" />

      <main className="contenedor-áreas">
        <div className="encabezado-áreas">
          <h2>GESTIÓN / CONSULTA / REVISIÓN DE REPORTES</h2>
        </div>

        {/* PESTAÑAS */}
        <div className="tabs-reportes">
          <button className={tab === "crear" ? "active" : ""} onClick={() => setTab("crear")}>
            Crear reporte
          </button>
          <button className={tab === "consultar" ? "active" : ""} onClick={() => setTab("consultar")}>
            Consultar reportes
          </button>
          <button className={tab === "exportar" ? "active" : ""} onClick={() => setTab("exportar")}>
            Exportar
          </button>
          <button className={tab === "correcciones" ? "active" : ""} onClick={() => setTab("correcciones")}>
            Correcciones de asistencia
          </button>
        </div>

        <div className="contenedor-reportes">

          {/* ============================
              CREAR REPORTE
          ============================ */}
          {tab === "crear" && (
            <ReportesCrear
              tipoReporte={tipoReporte}
              setTipoReporte={setTipoReporte}
              areaId={areaId}
              setAreaId={setAreaId}
              colaboradorId={colaboradorId}
              setColaboradorId={setColaboradorId}
              fechaDesde={fechaDesde}
              setFechaDesde={setFechaDesde}
              fechaHasta={fechaHasta}
              setFechaHasta={setFechaHasta}
              areas={areas}
              colaboradores={colaboradores}
              colaboradorOptions={colaboradorOptions}
              crearReporte={crearReporte}
            />
          )}

          {/* ============================
              CONSULTAR REPORTES
          ============================ */}
          {tab === "consultar" && (
            <ReportesConsultar
              query={query}
              setQuery={setQuery}
              areaId={areaId}
              setAreaId={setAreaId}
              colaboradorId={colaboradorId}
              setColaboradorId={setColaboradorId}
              tipoReporte={tipoReporte}
              setTipoReporte={setTipoReporte}
              fechaFiltroModo={fechaFiltroModo}
              setFechaFiltroModo={setFechaFiltroModo}
              fechaExacta={fechaExacta}
              setFechaExacta={setFechaExacta}
              fechaDesde={fechaDesde}
              setFechaDesde={setFechaDesde}
              fechaHasta={fechaHasta}
              setFechaHasta={setFechaHasta}
              areas={areas}
              colaboradores={colaboradores}
              reportesFiltrados={reportesFiltrados}
              reporteSeleccionado={reporteSeleccionado}
              setReporteSeleccionadoId={setReporteSeleccionadoId}
             // eliminarReporte={eliminarReporte}
            />
          )}

          {/* ============================
              EXPORTAR
          ============================ */}
          {tab === "exportar" && (
            <ReportesExportar
              reporteSeleccionado={reporteSeleccionado}
              exportarPdf={exportarPdf}
              exportarExcel={exportarExcel}
              setReportes={setReportes}
              setReporteSeleccionadoId={setReporteSeleccionadoId}
            />
          )}

          {/* ============================
              CORRECCIONES
          ============================ */}
          {tab === "correcciones" && (
            <ReportesCorrecciones
              usuario={usuario}
              fechaCorreccion={fechaCorreccion}
              setFechaCorreccion={setFechaCorreccion}
              correccionAreaId={correccionAreaId}
              setCorreccionAreaId={setCorreccionAreaId}
              correccionColaboradorId={correccionColaboradorId}
              setCorreccionColaboradorId={setCorreccionColaboradorId}
              areas={areas}
              colaboradores={colaboradores}
              registrosCorreccion={registrosCorreccion}
              abrirEdicionRegistro={abrirEdicionRegistro}
              eliminarRegistroAsistencia={eliminarRegistroAsistencia}
              registroEditando={registroEditando}
              setRegistroEditando={setRegistroEditando}
              guardarEdicionRegistro={guardarEdicionRegistro}
            />
          )}
        </div>
      </main>
    </div>
    );
}


export default Reportes;
