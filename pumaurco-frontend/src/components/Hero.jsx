import React from 'react';
import fondoHero from '../assets/img/fondo-hero.png';

const Hero = () => {
  return (
    <div 
      className="hero" 
      style={{ 
        backgroundImage: `linear-gradient(rgba(17, 17, 17, 0.7), rgba(17, 17, 17, 0.7)), url(${fondoHero})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <h1>CONSIGUE TUS UNIFORMES PERSONALIZADOS A PRECIOS BAJOS</h1>
      <div className="hero-pills">
        <button className="pill-btn">Alta durabilidad</button>
        <button className="pill-btn">Transpirabilidad</button>
        <button className="pill-btn">Ergonomía en Movimiento</button>
      </div>
    </div>
  );
};

export default Hero;
