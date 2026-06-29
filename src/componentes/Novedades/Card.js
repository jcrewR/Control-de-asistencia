import React from "react";
import "./Card.css";

function Targeta({
  novedad,
  colaborador,
  area,
  esHistorial = false,
  onVer,
  onEditar,
  onAprobar,
  onRechazar,
  onSolicitarSustentacion
}) {
  return (
    <div className={`novedad-card ${esHistorial ? "historial" : ""}`}>
      <p><strong>Colaborador:</strong> {colaborador?.name}</p>
      <p><strong>Área:</strong> {area?.name || "Sin área"}</p>
      <p><strong>Tipo:</strong> {novedad.tipo}</p>

      {esHistorial && (
        <p><strong>Estado:</strong> {novedad.estado}</p>
      )}

      {!esHistorial && (
        <>
          <p><strong>Descripción:</strong> {novedad.descripcion}</p>
          <p><strong>Soporte:</strong> {novedad.soporte || "No adjunto"}</p>
        </>
      )}

      {novedad.nota && (
        <p><strong>Nota:</strong> {novedad.nota}</p>
      )}

      <div className="acciones-novedad">
        <button onClick={() => onVer(novedad)}>Ver</button>
        <button onClick={() => onEditar(novedad)}>Editar</button>

        {!esHistorial && (
          <>
            <button onClick={() => onAprobar(novedad.id)}>Aprobar</button>
            <button onClick={() => onRechazar(novedad.id)}>Rechazar</button>
            <button onClick={() => onSolicitarSustentacion(novedad.id)}>
              Solicitar Sustentación
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Targeta;
