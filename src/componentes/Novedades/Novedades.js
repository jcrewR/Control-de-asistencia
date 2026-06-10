import React, { useState, useEffect } from "react";
import Header from "../Header/Header";
import "./Novedades.css";

/* ---------- Helpers localStorage (mantengo tus funciones) ---------- */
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
  const next = prev.map((x) => (String(x.id) === String(id) ? { ...x, ...patch } : x));
  setData(key, next);
  return next;
}

/* ---------- Modal / Formulario de Novedad (reutilizable) ---------- */
function ModalNovedad({ modo, novedadInicial, colaboradores, onClose, onSave }) {
  const esLectura = modo === "ver";
  const [form, setForm] = useState(() => ({ ...novedadInicial }));

  useEffect(() => {
    setForm({ ...novedadInicial });
  }, [novedadInicial]);

  const manejarCambio = (campo, valor) => {
    setForm((f) => ({ ...f, [campo]: valor }));
  };

  const manejarArchivo = (e) => {
    const archivo = e.target.files[0];
    if (!archivo) {
      manejarCambio("soporte", null);
      return;
    }
    if (archivo.type !== "application/pdf") {
      alert("El soporte debe ser un archivo PDF.");
      return;
    }
    // guardamos solo el nombre (puedes adaptar para subir/guardar binario)
    manejarCambio("soporte", archivo.name);
  };

  const submit = (e) => {
    e.preventDefault();
    if (esLectura) {
      onClose();
      return;
    }
    // validaciones básicas
    if (!form.colaboradorId || !form.tipo || !form.fechaInicio || !form.fechaFin || !form.descripcion) {
      alert("Complete los campos obligatorios.");
      return;
    }
    onSave(form);
  };

  return (
    <div className="modal-fondo">
      <div className="modal-contenido">
        <h2>
          {modo === "crear" && "Registrar Novedad"}
          {modo === "editar" && "Editar Novedad"}
          {modo === "ver" && "Detalle de la Novedad"}
        </h2>

        <form className="formulario-novedad" onSubmit={submit}>
          <label>COLABORADOR</label>
          <select
            name="colaboradorId"
            value={form.colaboradorId ?? ""}
            onChange={(e) => manejarCambio("colaboradorId", e.target.value)}
            disabled={esLectura}
            required
          >
            <option value="">Seleccione un colaborador</option>
            {colaboradores.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <label>Tipo de novedad</label>
          <select
            name="tipo"
            value={form.tipo ?? ""}
            onChange={(e) => manejarCambio("tipo", e.target.value)}
            disabled={esLectura}
            required
          >
            <option value="">Seleccione</option>
            <option value="vacaciones">Vacaciones</option>
            <option value="retraso">Retraso</option>
            <option value="falta">Falta</option>
            <option value="permiso">Permiso</option>
            <option value="otro">Otro</option>
          </select>

          <label>Fecha de inicio</label>
          <input
            type="date"
            name="fechaInicio"
            value={form.fechaInicio ?? ""}
            onChange={(e) => manejarCambio("fechaInicio", e.target.value)}
            disabled={esLectura}
            required
          />

          <label>Fecha de fin</label>
          <input
            type="date"
            name="fechaFin"
            value={form.fechaFin ?? ""}
            onChange={(e) => manejarCambio("fechaFin", e.target.value)}
            disabled={esLectura}
            required
          />

          <label>Descripción</label>
          <textarea
            name="descripcion"
            value={form.descripcion ?? ""}
            onChange={(e) => manejarCambio("descripcion", e.target.value)}
            disabled={esLectura}
            required
          />

          <label>Soporte (PDF)</label>
          {!esLectura ? (
            <input type="file" accept="application/pdf" onChange={manejarArchivo} />
          ) : (
            <p>{form.soporte || "No adjunto"}</p>
          )}

          <div className="acciones-formulario">
            {!esLectura && (
              <button type="submit" className="boton boton-guardar">
                {modo === "editar" ? "Actualizar" : "Guardar"}
              </button>
            )}
            <button type="button" className="boton boton-cancelar" onClick={onClose}>
              {esLectura ? "Cerrar" : "Cancelar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ---------- Componente principal Novedades ---------- */
function Novedades() {
  // datos sincronizados
  const [colaboradores, setColaboradores] = useState(() => getData("colaboradores", []));
  const [areas, setAreas] = useState(() => getData("areas", []));
  const [asistencias, setAsistencias] = useState(() => getData("attendanceLog", []));
  const [novedades, setNovedades] = useState(() => getData("novedades", []));

  useEffect(() => {
    setColaboradores(getData("colaboradores", []));
    setAreas(getData("areas", []));
    setAsistencias(getData("attendanceLog", []));
    setNovedades(getData("novedades", []));
  }, []);

  // filtros / búsqueda
  const [query, setQuery] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");

  // modal
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modoModal, setModoModal] = useState("crear"); // crear | editar | ver
  const [novedadActual, setNovedadActual] = useState(null);

  // helpers para obtener datos relacionados
  const obtenerColaborador = (id) => colaboradores.find((c) => String(c.id) === String(id));
  const obtenerArea = (colaborador) => areas.find((a) => a.id === colaborador?.areaId);
  const obtenerAsistencias = (colaborador) => asistencias.filter((a) => a.collaboratorId === colaborador?.id);

  // acciones CRUD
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
        fechaRegistro: new Date().toLocaleString()
      };
      const nuevas = addItem("novedades", nueva);
      setNovedades(nuevas);
      alert("Novedad registrada como pendiente.");
    } else if (modoModal === "editar") {
      const nuevas = updateItem("novedades", form.id, { ...form });
      setNovedades(nuevas);
      alert("Novedad actualizada.");
    }
    setModalAbierto(false);
  };

  const confirmar = (mensaje) => window.confirm(mensaje);

  const aprobar = (id) => {
    if (!confirmar("¿Desea aprobar esta novedad?")) return;
    const nuevas = updateItem("novedades", id, { estado: "aprobada" });
    setNovedades(nuevas);
  };

  const rechazar = (id) => {
    if (!confirmar("¿Desea rechazar esta novedad?")) return;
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

  // filtros aplicados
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

  return (
  <div className="contenedor-novedades">
    <Header active="novedades" />

    {/* TÍTULO PRINCIPAL */}
    <div className="contenedor-titulo">
      <h2>Novedades</h2>
    </div>

    <div className="busqueda-adicion">
      {/* BARRA SUPERIOR: filtros + botón agregar */}
      <div className="barra-superior">
        <input
          type="text"
          placeholder="Buscar por colaborador, tipo o descripción..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <select value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
          <option value="">Todos los tipos</option>
          <option value="vacaciones">Vacaciones</option>
          <option value="retraso">Retraso</option>
          <option value="falta">Falta</option>
          <option value="permiso">Permiso</option>
          <option value="otro">Otro</option>
        </select>

        <button onClick={abrirCrear} className="boton-agregar">
          Agregar Novedad
        </button>
      </div>
    </div>

    {/* PANEL DE LISTAS */}
    <div className="panel-listas">

      {/* PENDIENTES */}
      <section className="pendientes-historial">
        <div className="contenedor-titulo">
          <h2>Novedades Pendientes</h2>
        </div>

        {pendientes.length === 0 ? (
          <p>No hay novedades pendientes.</p>
        ) : (
          pendientes.map((n) => {
            const colab = obtenerColaborador(n.colaboradorId);
            const area = obtenerArea(colab);
            const asistenciasColab = obtenerAsistencias(colab);

            return (
              <div key={n.id} className="tarjeta-novedad">
                <p><strong>Colaborador:</strong> {colab?.name}</p>
                <p><strong>Área:</strong> {area?.name || "Sin área"}</p>
                <p><strong>Tipo:</strong> {n.tipo}</p>
                <p><strong>Descripción:</strong> {n.descripcion}</p>
                <p><strong>Soporte:</strong> {n.soporte || "No adjunto"}</p>
                <div className="acciones-tarjeta">
                  <button onClick={() => abrirVer(n)}>Ver</button>
                  <button onClick={() => abrirEditar(n)}>Editar</button>
                  <button onClick={() => aprobar(n.id)}>Aprobar</button>
                  <button onClick={() => rechazar(n.id)}>Rechazar</button>
                  <button onClick={() => solicitarSustentacion(n.id)}>Solicitar Sustentación</button>
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* HISTORIAL */}
      <section className="pendientes-historial">
        <div className="contenedor-titulo">
          <h2>Historial de Novedades</h2>
        </div>

        {historial.length === 0 ? (
          <p>No hay historial disponible.</p>
        ) : (
          historial.map((n) => {
            const colab = obtenerColaborador(n.colaboradorId);
            const area = obtenerArea(colab);

            return (
              <div key={n.id} className="tarjeta-novedad historial">
                <p><strong>Colaborador:</strong> {colab?.name}</p>
                <p><strong>Área:</strong> {area?.name || "Sin área"}</p>
                <p><strong>Tipo:</strong> {n.tipo}</p>
                <p><strong>Estado:</strong> {n.estado}</p>
                {n.nota && <p><strong>Nota:</strong> {n.nota}</p>}

                <div className="acciones-tarjeta">
                  <button onClick={() => abrirVer(n)}>Ver</button>
                  <button onClick={() => abrirEditar(n)}>Editar</button>
                </div>
              </div>
            );
          })
        )}
      </section>
    </div>

    {/* Modal flotante */}
    {modalAbierto && (
      <ModalNovedad
        modo={modoModal}
        novedadInicial={novedadActual}
        colaboradores={colaboradores}
        onClose={() => setModalAbierto(false)}
        onSave={(form) => {
          if (modoModal === "editar" && !form.id) {
            form.id = novedadActual?.id;
          }
          guardarNovedad(form);
        }}
      />
    )}
  </div>
);
}

export default Novedades;