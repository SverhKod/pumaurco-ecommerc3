import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const SobreNosotros = () => {
  return (
    <div>
      <Navbar />
      
      <div style={{ backgroundColor: '#e2e2e2', padding: '60px 10%', textAlign: 'center', color: '#111' }}>
        <h1 style={{ fontFamily: "'Oswald', 'Bebas Neue', 'Impact', sans-serif", fontSize: '4rem', marginBottom: '20px', letterSpacing: '2px' }}>
          SOBRE NOSOTROS
        </h1>
        <p style={{ fontSize: '1.2rem', fontWeight: 'bold', maxWidth: '900px', margin: '0 auto', lineHeight: '1.6' }}>
          Somos frabricantes de todo tipo de ropa deportiva, sublimados dijitalizados, bordados y estampados; nuestro objetivo es diseñar prendas con alta calidad y durabilidad al gusto del cliente tanto regional como nacional
        </p>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '60px 15%', color: '#111', fontSize: '1rem', lineHeight: '1.8', textAlign: 'justify' }}>
        <p style={{ marginBottom: '20px', fontWeight: 'bold' }}>
          Hace más de 25 años, en el corazón de Chachapoyas, nació PUMAURCO con una idea clara: crear prendas deportivas que respondan al gusto, la identidad y las necesidades de nuestra gente. Iniciamos este camino trabajando prendas a costura, escuchando de cerca a nuestros clientes, y fue precisamente esa conexión la que dio origen a nuestras primeras líneas de ropa deportiva.
        </p>
        
        <p style={{ marginBottom: '20px', fontWeight: 'bold' }}>
          Con el paso del tiempo, PUMAURCO evolucionó. Incorporamos maquinaria industrial proveniente de la capital del Perú y adoptamos procesos modernos que nos permitieron crecer de manera sostenida, con un objetivo firme: democratizar la calidad del textil peruano, llevando productos de alto nivel a nuestra región y a diversas ciudades del país.
        </p>
        
        <p style={{ marginBottom: '20px', fontWeight: 'bold' }}>
          En PUMAURCO no solo confeccionamos prendas; construimos inspiración. Cada diseño combina creatividad, color, funcionalidad y puntualidad, respaldados por un profundo sentido de responsabilidad. Nos aseguramos de que cada prenda refleje una historia de esfuerzo, compromiso y respeto por quienes la usan y por quienes la fabrican.
        </p>
        
        <p style={{ marginBottom: '20px', fontWeight: 'bold' }}>
          Trabajamos de la mano con proveedores nacionales y contamos con tecnología de última generación, lo que nos permite producir con excelencia, cuidando el medio ambiente y garantizando condiciones laborales justas. Creemos firmemente que el desarrollo industrial debe ir de la mano con el respeto por nuestro planeta y por las personas.
        </p>
        
        <p style={{ marginBottom: '20px', fontWeight: 'bold' }}>
          Nuestra mirada siempre está puesta en el futuro: acompañarte en cada partido, en cada aliento institucional y en cada paso hacia tus metas. Porque llegar más lejos comienza con una decisión: creer en ti mismo.
        </p>
        
        <p style={{ marginBottom: '20px', fontWeight: 'bold' }}>
          Bienvenido a PUMAURCO Jamily Sport, donde cada prenda nace para impulsarte a alcanzar lo más alto.
        </p>
      </div>

      <Footer />
    </div>
  );
};

export default SobreNosotros;
