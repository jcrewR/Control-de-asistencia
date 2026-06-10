import { useState, useEffect } from "react";
import "./FechaHora.css";

function FechaHora() {
  const [fecha, setFecha] = useState(new Date());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setFecha(new Date());
    }, 1000); // actualiza cada segundo

    return () => clearInterval(intervalo); // limpia el intervalo al desmontar
  }, []);

  return (
    <div className="fecha-hora">
      <span>{fecha.toLocaleDateString()}</span>
      <span>{fecha.toLocaleTimeString()}</span>
    </div>
  );
}

export default FechaHora;
