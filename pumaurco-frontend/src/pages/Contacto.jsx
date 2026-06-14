import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FiMapPin, FiMail, FiClock, FiPhone } from 'react-icons/fi';
import logo from '../assets/img/logo-dorado.png';

const Contacto = () => {
  return (
    <div>
      <Navbar />
      
      <div style={{ background: 'linear-gradient(to bottom, #ded2c3, #bfa669)', padding: '60px 10%', color: '#111' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 style={{ fontFamily: "'Oswald', 'Bebas Neue', 'Impact', sans-serif", fontSize: '4rem', letterSpacing: '2px', margin: '0 0 10px 0' }}>
            CONTACTENOS
          </h1>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>
            ¿Tiene alguna pregunta? Contáctenos en cualquier momento.
          </h3>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '5px 0 0 0' }}>
            Siempre estamos disponibles para ayudarle.
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '50px', flexWrap: 'wrap' }}>
          {/* Columna Izquierda: Información */}
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '2rem', marginBottom: '15px' }}>CONTACTOS</h2>
            <p style={{ fontWeight: 'bold', marginBottom: '40px', maxWidth: '350px' }}>
              Comunícate con nosotros o envíanos un correo y te responderemos.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              <div>
                <FiMapPin style={{ fontSize: '2rem', marginBottom: '10px' }} />
                <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '1.5rem', margin: '0 0 5px 0' }}>DIRECCIÓN</h3>
                <p style={{ fontWeight: 'bold', margin: 0 }}>Jr. Union 933 - Chachapoyas</p>
              </div>
              
              <div>
                <FiClock style={{ fontSize: '2rem', marginBottom: '10px' }} />
                <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '1.5rem', margin: '0 0 5px 0' }}>ANTENCION</h3>
                <p style={{ fontWeight: 'bold', margin: 0 }}>Lunes - viernes: 9:00 - 18:00</p>
                <p style={{ fontWeight: 'bold', margin: 0 }}>sabado - domingo: 10:00 - 14:00</p>
              </div>

              <div>
                <FiMail style={{ fontSize: '2rem', marginBottom: '10px' }} />
                <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '1.5rem', margin: '0 0 5px 0' }}>CORREO ELECTRONICO</h3>
                <p style={{ fontWeight: 'bold', margin: 0 }}>pumaurco@hotmail.com</p>
              </div>

              <div>
                <FiPhone style={{ fontSize: '2rem', marginBottom: '10px' }} />
                <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '1.5rem', margin: '0 0 5px 0' }}>TELEFONOS</h3>
                <ul style={{ fontWeight: 'bold', margin: 0, paddingLeft: '20px' }}>
                  <li>965622834</li>
                  <li>965618539</li>
                  <li>964537760</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Formulario */}
          <div style={{ flex: 1.2, minWidth: '400px', backgroundColor: '#fff', borderRadius: '30px', padding: '40px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '2.5rem', margin: '0 0 5px 0' }}>Envianos un mensaje</h2>
              <p style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>¡Rellene el formulario a continuación y nos pondremos en contacto con usted en 10 minutos!</p>
              <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
                <div style={{ backgroundColor: '#000', borderRadius: '50%', width: '80px', height: '80px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <img src={logo} alt="Puma Urco" style={{ width: '60px', objectFit: 'contain' }} />
                </div>
              </div>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} onSubmit={(e) => e.preventDefault()}>
              <div style={{ display: 'flex', gap: '15px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.8rem', color: '#666', marginBottom: '5px', display: 'block' }}>Nombre completo *</label>
                  <input type="text" placeholder="Ingrese el nombre completo" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', backgroundColor: '#f5f5f5' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.8rem', color: '#666', marginBottom: '5px', display: 'block' }}>Numero de telefono *</label>
                  <input type="text" placeholder="Dijitar número telefonico (con codigo del pais)" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', backgroundColor: '#f5f5f5' }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.8rem', color: '#666', marginBottom: '5px', display: 'block' }}>Correo electronico *</label>
                  <input type="email" placeholder="Introducir correo electronico" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', backgroundColor: '#f5f5f5' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.8rem', color: '#666', marginBottom: '5px', display: 'block' }}>Numero de jugadores *</label>
                  <input type="number" placeholder="Dijitar número de jugadores" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', backgroundColor: '#f5f5f5' }} />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: '#666', marginBottom: '5px', display: 'block' }}>Nombre del equipo/organizacion *</label>
                <input type="text" placeholder="Introducir nombre del equipo" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', backgroundColor: '#f5f5f5' }} />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: '#666', marginBottom: '5px', display: 'block' }}>Mensaje *</label>
                <textarea rows="4" placeholder="Ingrese su mensaje" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', backgroundColor: '#f5f5f5', resize: 'none' }}></textarea>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
                <button type="submit" style={{ backgroundColor: '#ff0000', color: '#fff', border: 'none', padding: '15px 50px', borderRadius: '30px', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 10px rgba(255,0,0,0.3)' }}>
                  Entregar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contacto;
