import React, { useState } from "react";
import Header from "../Header/Header";
import "./Soporte.css";

function Soporte() {

  // Estado del formulario
  const [tipoMensaje, setTipoMensaje] = useState("recomendacion");
  const [mensaje, setMensaje] = useState("");
  const [correo, setCorreo] = useState("");

  const enviarFormulario = (e) => {
    e.preventDefault();

    if (!mensaje.trim()) {
      alert("Por favor escribe un mensaje antes de enviar.");
      return;
    }

    alert("Tu mensaje ha sido enviado al equipo de soporte. ¡Gracias por comunicarte!");
    setMensaje("");
    setCorreo("");
    setTipoMensaje("recomendacion");
  };

  return (
    <div className="pagina-soporte">
      <Header active="soporte" />

      <main className="contenedor-soporte">

        {/* ENCABEZADO */}
        <div className="soporte-encabezado">
          <h2>Centro de Soporte Técnico</h2>
          <p className="soporte-subtitulo">
            Estamos aquí para ayudarte con cualquier duda, inconveniente o solicitud técnica.
          </p>
        </div>

        {/* FORMULARIO DE CONTACTO */}
        <section className="soporte-formulario-card">
          <h3>✉️ Enviar mensaje al soporte</h3>

          <form className="soporte-formulario" onSubmit={enviarFormulario}>

            <label>
              Tipo de mensaje
              <select
                value={tipoMensaje}
                onChange={(e) => setTipoMensaje(e.target.value)}
              >
                <option value="recomendacion">Recomendación</option>
                <option value="queja">Queja</option>
                <option value="reclamo">Reclamo</option>
                <option value="soporte">Solicitud de soporte técnico</option>
              </select>
            </label>

            <label>
              Correo de contacto (opcional)
              <input
                type="email"
                placeholder="tuemail@ejemplo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
              />
            </label>

            <label>
              Mensaje
              <textarea
                placeholder="Escribe aquí tu mensaje..."
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
              />
            </label>

            <button type="submit" className="btn-enviar-mensaje">
              Enviar mensaje
            </button>
          </form>
        </section>

        {/* TARJETAS PRINCIPALES */}
        <section className="soporte-grid">

          {/* CONTACTO */}
          <div className="soporte-card">
            <h3>📞 Líneas de contacto</h3>
            <p><strong>Teléfono:</strong> +57 320 555 8899</p>
            <p><strong>WhatsApp:</strong> +57 310 444 7788</p>
            <p><strong>Email:</strong> soporte@workasis.com</p>
            <p><strong>Horario:</strong> Lunes a Viernes — 8:00 AM a 6:00 PM</p>
          </div>

          {/* DIRECCIÓN */}
          <div className="soporte-card">
            <h3>📍 Dirección</h3>
            <p>WorkAsis S.A.S</p>
            <p>Calle 45 # 18-22</p>
            <p>Barrio Centro Empresarial</p>
            <p>Puerto Gaitán, Meta — Colombia</p>
          </div>

          {/* ESTADO DEL SISTEMA */}
          <div className="soporte-card">
            <h3>🟢 Estado del sistema</h3>
            <p><strong>Plataforma:</strong> Operativa</p>
            <p><strong>Base de datos:</strong> Estable</p>
            <p><strong>Servicios en la nube:</strong> Funcionando correctamente</p>
            <p className="estado-ok">No se han detectado fallos recientes.</p>
          </div>

        </section>

        {/* PREGUNTAS FRECUENTES */}
        <section className="soporte-faq">
          <h3>❓ Preguntas frecuentes</h3>

          <details>
            <summary>¿Cómo recupero mi contraseña?</summary>
            <p>En la pantalla de inicio de sesión selecciona “¿Olvidaste tu contraseña?” y sigue los pasos.</p>
          </details>

          <details>
            <summary>¿Cómo reporto un error en el sistema?</summary>
            <p>Puedes escribirnos al correo soporte@workasis.com o usar el formulario de esta página.</p>
          </details>

          <details>
            <summary>¿Cuánto tarda una respuesta del soporte?</summary>
            <p>El tiempo promedio de respuesta es de 1 a 3 horas en horario laboral.</p>
          </details>

          <details>
            <summary>¿Puedo solicitar capacitación?</summary>
            <p>Sí, ofrecemos capacitaciones virtuales para supervisores y administradores.</p>
          </details>
        </section>

        {/* PIE DE SECCIÓN */}
        <div className="soporte-footer">
          <p>WorkAsis © 2026 — Centro de Soporte Técnico</p>
        </div>

      </main>
    </div>
  );
}

export default Soporte;
