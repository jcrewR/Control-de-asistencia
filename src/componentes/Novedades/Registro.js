import React, { useState, useEffect } from "react";
import "./Registro.css";

function Registro({ modo, novedadInicial, colaboradores, onClose, onSave }) {
  const esLectura = modo === "ver";

  const [form, setForm] = useState({
    colaboradorId: "",
    tipo: "",
    descripcion: "",
    fechaInicio: "",
    fechaFin: "",
    soporte: null,
    ...novedadInicial
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      ...novedadInicial
    }));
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
    manejarCambio("soporte", archivo.name);
  };

  const submit = (e) => {
    e.preventDefault();
    if (esLectura) return onClose();

    if (!form.colaboradorId || !form.tipo || !form.fechaInicio || !form.fechaFin || !form.descripcion) {
      alert("Complete los campos obligatorios.");
      return;
    }

    onSave(form);
  };

  return (
    <div className="modal-novedad-fondo">
      <div className="modal-novedad-contenido">
        <h2>
          {modo === "crear" && "Registrar Novedad"}
          {modo === "editar" && "Editar Novedad"}
          {modo === "ver" && "Detalle de la Novedad"}
        </h2>

        <form className="modal-novedad-form" onSubmit={submit}>
          <label>Colaborador</label>
          <select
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
            value={form.fechaInicio ?? ""}
            onChange={(e) => manejarCambio("fechaInicio", e.target.value)}
            disabled={esLectura}
            required
          />

          <label>Fecha de fin</label>
          <input
            type="date"
            value={form.fechaFin ?? ""}
            onChange={(e) => manejarCambio("fechaFin", e.target.value)}
            disabled={esLectura}
            required
          />

          <label>Descripción</label>
          <textarea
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

          <div className="modal-novedad-acciones">
            {!esLectura && (
              <button type="submit" className="btn-guardar">
                {modo === "editar" ? "Actualizar" : "Guardar"}
              </button>
            )}
            <button type="button" className="btn-cancelar" onClick={onClose}>
              {esLectura ? "Cerrar" : "Cancelar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Registro;
