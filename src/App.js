import { Routes, Route } from 'react-router-dom';
import './App.css';
import Index from './componentes/Index/Index.js';
import Login from './componentes/Login/Login.js';
import Recuperar from './componentes/Login/RecuperarContrasena.js';
import Crear from './componentes/Login/CrearUsuario.js';  
import Home from './componentes/Home/Home.js';
import ControlAsistencia from './componentes/Asistencia/ControlAsistencia.js';
import Nomina from './componentes/Nomina/Nomina.js';
import Reporte from './componentes/Reportes/Reportes.js';
import Novedades from './componentes/Novedades/Novedades.js';
import Soporte from './componentes/Soporte/Soporte.js';
import PerfilUsuario from './componentes/PerfilUsuario/PerfilUsuario.js';
import Turnos from './componentes/Nomina/Turnos.js';
import CambiarContra from './componentes/Login/CambiarContra.js';
import Header from './componentes/Header/Header.js';





function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/index" element={<Index />} />
        <Route path="/Header" element={<Header />} />
        <Route path="/Recuperar" element={<Recuperar />} />
        <Route path="/Crear" element={<Crear />} />
        <Route path="/CambiarContra" element={<CambiarContra />} />
        {/* Página inicial: login + presentación */}
        <Route path="/Login" element={<Login />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/ControlAsistencia" element={<ControlAsistencia/>} />
        <Route path="/Nomina" element={<Nomina />} />
        <Route path="/Novedades" element={<Novedades />} />
        <Route path="/Soporte" element={<Soporte />} />
        <Route path="/Reportes" element={<Reporte />} />
        <Route path="/PerfilUsuario" element={<PerfilUsuario />} />
        <Route path="/Turnos" element={<Turnos />} />
      </Routes>
    </div>
  );
}

export default App;
