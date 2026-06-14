import React from 'react';
import { FiFacebook, FiInstagram, FiMessageCircle, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <>
      {/* LO QUE NOS DEFINE */}
      <section className="define-section">
        <h2 className="define-title">LO QUE NOS DEFINE</h2>
        <div className="define-grid">
          <div className="define-card">
            <div className="define-icon"></div>
            <h3>PROFESIONALISMO</h3>
            <p>Somos profesionales que innovan y diseñan las mejores prendas utilizando tecnología y los más exigentes estándares de calidad.</p>
          </div>
          <div className="define-card">
            <div className="define-icon"></div>
            <h3>OBJETIVO</h3>
            <p>Satisfacer a los clientes más exigentes con prendas exclusivas, brindando diseños sofisticados y construyendo una relación en el tiempo.</p>
          </div>
          <div className="define-card">
            <div className="define-icon"></div>
            <h3>VISIÓN</h3>
            <p>Ser la marca de ropa exclusiva en diseño, calidad e innovación; que represente la creatividad de la confección textil de la región y del Perú.</p>
          </div>
        </div>
      </section>

      {/* FOOTER PRINCIPAL */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-col">
            <h3>QUIENES SOMOS</h3>
            <p>
              Somos una empresa dedicada a la confección y estampado de prendas, especializada en transformar ideas en productos textiles de calidad. Combinamos diseño, precisión y creatividad para ofrecer soluciones personalizadas, cuidando cada detalle del proceso productivo y garantizando acabados durables que reflejan la identidad de nuestros clientes.
            </p>
          </div>
          <div className="footer-col">
            <h3>CONTACTO PUMAURCO</h3>
            <p>Nuestros números de contacto:</p>
            <ul>
              <li>+51965622834</li>
              <li>+51965618539</li>
              <li>+51964537760</li>
            </ul>
            <div className="footer-social">
              <FiFacebook />
              <FiInstagram />
              <FiMessageCircle />
              <FiMapPin />
            </div>
            <p className="footer-address">Jr. Unión 933 - Chachapoyas</p>
          </div>
          <div className="footer-col">
            <h3>ÚLTIMA NOTICIA</h3>
            <div className="news-box">
              <div className="news-date-circle">
                <span>30</span>
                <span>Mar</span>
              </div>
              <div className="news-text">
                <strong>PUMAURCO JAMILY SPORT</strong>
                <br/>
                <small>1 Comentario</small>
              </div>
            </div>
          </div>
          <div className="footer-col">
            <h3>ATENCION AL CLIENTE</h3>
            <ul>
              <li>• Preguntas frecuentes</li>
              <li>• Términos y condiciones</li>
              <li>• Garantía - Cambios y devoluciones</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
