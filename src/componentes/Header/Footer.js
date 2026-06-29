import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="redes-sociales">
        <a href="https://www.facebook.com/">
          <i className="fab fa-facebook"></i> Facebook
        </a>

        <a href="https://www.instagram.com/">
          <i className="fab fa-instagram"></i> Instagram
        </a>

        <a href="https://twitter.com/">
          <i className="fab fa-twitter"></i> Twitter
        </a>
      </div>

      <p>© {new Date().getFullYear()} WorkAsis. Todos los derechos reservados.</p>
    </footer>
  );
}

export default Footer;
