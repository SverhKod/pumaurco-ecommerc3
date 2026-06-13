import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/img/logo-dorado.png';

const Registro = () => {
  return (
    <div className="auth-container">
      <Link to="/">
        <img src={logo} alt="Puma Urco Logo" className="auth-logo" style={{ height: '80px' }} />
      </Link>
      <div className="auth-box large">
        <h2 className="auth-title">Crea una cuenta</h2>
        
        <div className="form-grid">
          <input type="text" placeholder="Nombre" className="auth-input" />
          <input type="text" placeholder="Apellido" className="auth-input" />
        </div>
        
        <div className="form-group">
          <label className="form-label">Fecha de nacimiento</label>
          <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
            <select className="auth-input">
              <option value="">Día</option>
              {[...Array(31)].map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
            </select>
            <select className="auth-input">
              <option value="">Mes</option>
              <option value="1">Enero</option>
              <option value="2">Febrero</option>
              <option value="3">Marzo</option>
              <option value="4">Abril</option>
              <option value="5">Mayo</option>
              <option value="6">Junio</option>
              <option value="7">Julio</option>
              <option value="8">Agosto</option>
              <option value="9">Septiembre</option>
              <option value="10">Octubre</option>
              <option value="11">Noviembre</option>
              <option value="12">Diciembre</option>
            </select>
            <select className="auth-input">
              <option value="">Año</option>
              <option value="2005">2005</option>
              <option value="2000">2000</option>
              <option value="1995">1995</option>
              <option value="1990">1990</option>
            </select>
          </div>
        </div>
        
        <div className="form-group">
          <label className="form-label">Género</label>
          <div className="radio-group">
            <label className="radio-label">
              <input type="radio" name="genero" value="mujer" /> Mujer
            </label>
            <label className="radio-label">
              <input type="radio" name="genero" value="hombre" /> Hombre
            </label>
            <label className="radio-label">
              <input type="radio" name="genero" value="personalizado" /> Personalizado
            </label>
          </div>
        </div>
        
        <input type="text" placeholder="Celular / Correo" className="auth-input" />
        <input type="password" placeholder="Contraseña nueva" className="auth-input" />
        
        <button className="auth-btn-primary">Regístrate</button>
        <Link to="/login" style={{ width: '100%', display: 'block' }}>
          <button className="auth-btn-secondary">Regresar</button>
        </Link>
      </div>
    </div>
  );
};

export default Registro;
