import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/img/logo-dorado.png';

const Login = () => {
  return (
    <div className="auth-container">
      <Link to="/">
        <img src={logo} alt="Puma Urco Logo" className="auth-logo" />
      </Link>
      <div className="auth-box">
        <h2 className="auth-title">Iniciar sesión</h2>
        
        <input type="email" placeholder="Ingrese su correo" className="auth-input" />
        <input type="password" placeholder="Ingrese su contraseña" className="auth-input" />
        
        <Link to="/recuperar" className="auth-link">Recuperar contraseña</Link>
        
        <button className="auth-btn-primary">Iniciar sesión</button>
        <Link to="/registro" style={{ width: '100%', display: 'block' }}>
          <button className="auth-btn-secondary">Registrarse</button>
        </Link>
      </div>
    </div>
  );
};

export default Login;
