import { Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './componentes/Login/Login.js';
import Header from './componentes/Header/Header.js';
import Home from './componentes/Home/Home.js';
import ControlAsistencia from './componentes/Asistencia/ControlAsistencia.js';
import AreasTrabajo from './componentes/AreasTrabajo/AreasTrabajo.js';
import Nomina from './componentes/Nomina/Nomina.js';
import Reporte from './componentes/Reportes/Reportes.js';
import Novedades from './componentes/Novedades/Novedades.js';
import Roles from './componentes/Roles/Roles.js';
import Soporte from './componentes/Soporte/Soporte.js';

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Página inicial: login + presentación */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* Secciones internas después de iniciar sesión */}
        <Route path="/home" element={<Home />} />
        <Route path="/ControlAsistencia" element={<ControlAsistencia/>} />
        <Route path="/Areastrabajo" element={<AreasTrabajo />} />
        <Route path="/Nomina" element={<Nomina />} />
        <Route path="/Novedades" element={<Novedades />} />
        <Route path="/Roles" element={<Roles />} />
        <Route path="/Soporte" element={<Soporte />} />
        <Route path="/Reportes" element={<Reporte />} />
      </Routes>
    </div>
  );
}

export default App;
