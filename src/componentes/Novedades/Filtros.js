import React from "react";
import "./Filtros.css";

function Filtros({ query, setQuery, filtroTipo, setFiltroTipo, onAgregar }) {
  return (
    <div className="novedades-filters">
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

      <button className="btn-agregar-novedad" onClick={onAgregar}>
        Agregar Novedad
      </button>
    </div>
  );
}

export default Filtros;
