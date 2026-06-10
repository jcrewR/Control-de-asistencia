import React from "react";

function ColaboradorForm({ colaborador, areas, onChange, onPhotoChange, onSubmit, onCancel, isEditing }) {
  return (
    <form className="formulario-área" onSubmit={onSubmit}>
      <input
        value={colaborador.documento}
        onChange={(e) => onChange("documento", e.target.value)}
        placeholder="Documento"
        required
      />
      <input
        value={colaborador.name}
        onChange={(e) => onChange("name", e.target.value)}
        placeholder="Nombre completo"
        required
      />
      <input
        value={colaborador.email || ""}
        onChange={(e) => onChange("email", e.target.value)}
        placeholder="Correo electrónico"
        type="email"
      />
      <input
        value={colaborador.telefono || ""}
        onChange={(e) => onChange("telefono", e.target.value)}
        placeholder="Número de teléfono"
      />
      <input
        value={colaborador.role}
        onChange={(e) => onChange("role", e.target.value)}
        placeholder="Cargo"
      />
      <select value={colaborador.genero || ""} onChange={(e) => onChange("genero", e.target.value)}>
        <option value="">Selecciona género</option>
        <option value="Masculino">Masculino</option>
        <option value="Femenino">Femenino</option>
        <option value="Otro">Otro</option>
      </select>
      <select value={colaborador.areaId ?? ""} onChange={(e) => onChange("areaId", e.target.value)}>
        <option value="">Sin asignar</option>
        {areas.map((a) => (
          <option key={a.id} value={a.id}>
            {a.title}
          </option>
        ))}
      </select>

      <div className="campo-foto">
        <label htmlFor="photoInput">Foto del colaborador</label>
        <input id="photoInput" type="file" accept="image/*" onChange={onPhotoChange} />
        {colaborador.photo && <img src={colaborador.photo} alt="Vista previa" className="vista-previa-foto" />}
      </div>

      <div className="acciones-formulario">
        <button type="submit" className="botón botón-guardar">
          {isEditing ? "Actualizar" : "Guardar"}
        </button>
        <button type="button" className="botón botón-cancelar" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default ColaboradorForm;
