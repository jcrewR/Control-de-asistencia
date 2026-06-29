import { useState, useEffect } from "react";

/* Helpers de localStorage */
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

function addItem(key, item) {
  const prev = getData(key, []);
  const next = [item, ...prev];
  setData(key, next);
  return next;
}

function updateItem(key, id, patch) {
  const prev = getData(key, []);
  const next = prev.map((x) =>
    String(x.id) === String(id) ? { ...x, ...patch } : x
  );
  setData(key, next);
  return next;
}

/* ---------------------- HOOK PRINCIPAL ---------------------- */
export function useNovedades() {
  // Datos base
  const [colaboradores, setColaboradores] = useState([]);
  const [areas, setAreas] = useState([]);
  const [asistencias, setAsistencias] = useState([]);
  const [novedades, setNovedades] = useState([]);

  // Filtros
  const [query, setQuery] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");

  // Modal
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modoModal, setModoModal] = useState("crear");
  const [novedadActual, setNovedadActual] = useState(null);

  /* Cargar datos al iniciar */
  useEffect(() => {
    setColaboradores(getData("colaboradores", []));
    setAreas(getData("areas", []));
    setAsistencias(getData("attendanceLog", []));
    setNovedades(getData("novedades", []));
  }, []);

  /* Helpers */
  const obtenerColaborador = (id) =>
    colaboradores.find((c) => String(c.id) === String(id));

  const obtenerArea = (colaborador) =>
    areas.find((a) => a.id === colaborador?.areaId);

  const obtenerAsistencias = (colaborador) =>
    asistencias.filter((a) => a.collaboratorId === colaborador?.id);

  /* ---------------------- ACCIONES ---------------------- */

  const abrirCrear = () => {
    setModoModal("crear");
    setNovedadActual({
      colaboradorId: "",
      tipo: "",
      descripcion: "",
      fechaInicio: "",
      fechaFin: "",
      soporte: null
    });
    setModalAbierto(true);
  };

  const abrirVer = (n) => {
    setModoModal("ver");
    setNovedadActual(n);
    setModalAbierto(true);
  };

  const abrirEditar = (n) => {
    setModoModal("editar");
    setNovedadActual(n);
    setModalAbierto(true);
  };

  const guardarNovedad = (form) => {
    if (modoModal === "crear") {
      const nueva = {
        id: Date.now(),
        ...form,
        estado: "pendiente",
        fechaRegistro: Date.now()
      };
      const nuevas = addItem("novedades", nueva);
      setNovedades(nuevas);
    } else {
      const nuevas = updateItem("novedades", form.id, { ...form });
      setNovedades(nuevas);
    }
    setModalAbierto(false);
  };

  const aprobar = (id) => {
    const nuevas = updateItem("novedades", id, { estado: "aprobada" });
    setNovedades(nuevas);
  };

  const rechazar = (id) => {
    const nuevas = updateItem("novedades", id, { estado: "rechazada" });
    setNovedades(nuevas);
  };

  const solicitarSustentacion = (id) => {
    const texto = prompt("Ingrese la solicitud de sustentación:");
    if (!texto) return;
    const nuevas = updateItem("novedades", id, {
      estado: "sustentación solicitada",
      nota: texto
    });
    setNovedades(nuevas);
  };

  /* ---------------------- FILTROS ---------------------- */

  const filtradas = novedades.filter((n) => {
    if (filtroTipo && n.tipo !== filtroTipo) return false;

    if (query) {
      const col = obtenerColaborador(n.colaboradorId);
      const texto = `${n.tipo} ${n.descripcion} ${col?.name || ""}`.toLowerCase();
      if (!texto.includes(query.toLowerCase())) return false;
    }

    return true;
  });

  const pendientes = filtradas.filter((n) => n.estado === "pendiente");
  const historial = filtradas.filter((n) => n.estado !== "pendiente");

  /* ---------------------- RETORNO ---------------------- */
  return {
    // datos
    colaboradores,
    areas,
    asistencias,
    novedades,

    // filtros
    query,
    setQuery,
    filtroTipo,
    setFiltroTipo,

    // modal
    modalAbierto,
    modoModal,
    novedadActual,
    abrirCrear,
    abrirVer,
    abrirEditar,
    guardarNovedad,
    setModalAbierto,

    // acciones
    aprobar,
    rechazar,
    solicitarSustentacion,

    // helpers
    obtenerColaborador,
    obtenerArea,
    obtenerAsistencias,

    // listas filtradas
    pendientes,
    historial
  };
}
