import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col">
          <h3>QUIENES SOMOS</h3>
          <ul>
            <li>Nuestra Historia</li>
            <li>Misión y Visión</li>
            <li>Trabaja con nosotros</li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>CONTACTO</h3>
          <ul>
            <li>Av. Principal 123, Lima</li>
            <li>info@pumaurco.com</li>
            <li>+51 987 654 321</li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>ÚLTIMA NOTICIA</h3>
          <div className="news-box">
            <span className="news-date">12 de Junio, 2026</span>
            ¡Nueva colección de invierno ya disponible en todas nuestras tiendas!
          </div>
        </div>
        <div className="footer-col">
          <h3>ATENCIÓN AL CLIENTE</h3>
          <ul>
            <li>Términos y Condiciones</li>
            <li>Política de Devoluciones</li>
            <li>Preguntas Frecuentes</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} PUMAURCO JAMILY SPORT. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;
