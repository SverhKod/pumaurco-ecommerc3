import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/img/logo-dorado.png';

const Recuperar = () => {
  return (
    <div className="auth-container">
      <Link to="/">
        <img src={logo} alt="Puma Urco Logo" className="auth-logo" />
      </Link>
      <div className="auth-box">
        <h2 className="auth-title">Recupera tu cuenta</h2>
        
        <input type="password" placeholder="Ingresar la contraseña nueva" className="auth-input" />
        
        <button className="auth-btn-primary">Restaurar</button>
        <Link to="/login" style={{ width: '100%', display: 'block' }}>
          <button className="auth-btn-secondary">Regresar</button>
        </Link>
      </div>
    </div>
  );
};

export default Recuperar;
