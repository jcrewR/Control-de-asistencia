import React from "react";
import Header from "../Header/Header";

import { useNovedades } from "./useNovedades";
import Registro from "./Registro";
import Targeta from "./Card";
import Filtros from "./Filtros";

import "./Novedades.css";

function Novedades() {
  const {
    // filtros
    query, setQuery,
    filtroTipo, setFiltroTipo,

    // datos
    colaboradores,
    obtenerColaborador,
    obtenerArea,

    // listas
    pendientes,
    historial,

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
    solicitarSustentacion
  } = useNovedades();

  return (
    <div className="contenedor-novedades">
      <Header active="novedades" />

      {/* TÍTULO */}
      <div className="contenedor-titulo">
        <h2>Novedades</h2>
      </div>

      {/* FILTROS */}
      <Filtros
        query={query}
        setQuery={setQuery}
        filtroTipo={filtroTipo}
        setFiltroTipo={setFiltroTipo}
        onAgregar={abrirCrear}
      />

      {/* PANEL DE LISTAS */}
      <div className="panel-listas">

        {/* PENDIENTES */}
        <section className="novedades-pendientes">
          <div className="contenedor-titulo">
            <h2>Novedades Pendientes</h2>
          </div>
          <div clasName="inter">
          {pendientes.length === 0 ? (
            <p>No hay novedades pendientes.</p>
          ) : (
            pendientes.map((n) => (
              <Targeta
                key={n.id}
                novedad={n}
                colaborador={obtenerColaborador(n.colaboradorId)}
                area={obtenerArea(obtenerColaborador(n.colaboradorId))}
                esHistorial={false}
                onVer={abrirVer}
                onEditar={abrirEditar}
                onAprobar={aprobar}
                onRechazar={rechazar}
                onSolicitarSustentacion={solicitarSustentacion}
              />
            ))
          )}
          </div>
        </section>

        {/* HISTORIAL */}
        <section className="novedades-historial">
          <div className="contenedor-titulo">
            <h2>Historial de Novedades</h2>
          </div>
          <div clasName="inter">
          {historial.length === 0 ? (
            <p>No hay historial disponible.</p>
          ) : (
            historial.map((n) => (
              <Targeta
                key={n.id}
                novedad={n}
                colaborador={obtenerColaborador(n.colaboradorId)}
                area={obtenerArea(obtenerColaborador(n.colaboradorId))}
                esHistorial={true}
                onVer={abrirVer}
                onEditar={abrirEditar}
              />
            ))
          )}
          </div>
        </section>
      </div>

      {/* MODAL */}
      {modalAbierto && (
        <Registro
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
