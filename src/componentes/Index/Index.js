import React from 'react';
import Header from '../Header/Header.js';
import Footer from '../Header/Footer.js';
import logo from '../../logo.png';
import './Index.css';

function Index() {
  return (
    <div className="index-contenedor">
      <Header />
      <div className="titulo-logo">
        <h1>Bienvenido a Control de Asistencia</h1>      
       <img src={logo} alt="WorkAsis Logo" className="logo" />
      </div>
            
       <nav className="navegación-principal">
         <div className="workasis">         
           <div className="descripcion">
            <h2>¿Quienes Somos?</h2>
              <p>WorkAsis es una aplicación de control de asistencia diseñada para facilitar la gestión de horarios y asistencia de los empleados. Con <strong>WorkAsis</strong>, los administradores pueden monitorear la asistencia, gestionar áreas de trabajo, administrar nóminas y generar reportes detallados. Además, los empleados pueden registrar su asistencia de manera rápida y sencilla, lo que mejora la eficiencia y la organización en el lugar de trabajo.</p>
          </div>

          <div className="descripcion">
            <h2>Nuestra Misión</h2>
            <p>Nuestra misión es proporcionar una solución integral de control de asistencia que facilite la gestión eficiente de los recursos  humanos y mejore la productividad en el entorno laboral.</p>
          </div>

          <div className="descripcion">
             <h2>Nuestra Visión</h2>
             <p>Nuestra visión es convertirnos en la plataforma de control de asistencia más confiable y transparente, donde empresas y trabajadores acceden a información clara, verificable y en tiempo real. Aspiramos a fortalecer la confianza laboral mediante herramientas digitales que promuevan la honestidad, la eficiencia y una gestión humana más justa y participativa.</p>
          </div>

        </div>
       </nav>
      <Footer />
    </div>
  );
}
export default Index;