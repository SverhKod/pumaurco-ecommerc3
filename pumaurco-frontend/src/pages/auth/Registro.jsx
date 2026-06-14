import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import logo from '../../assets/img/logo-dorado.png';
import Modal from '../../components/Modal';

const Registro = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    password: ''
  });
  const [modal, setModal] = useState({ isOpen: false, title: '', message: '', isError: false, redirect: false });
  const navigate = useNavigate();

  const handleRegistro = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/auth/registro', formData);
      setModal({
        isOpen: true,
        title: '¡Registro Exitoso!',
        message: 'Tu cuenta ha sido creada. Ahora puedes iniciar sesión.',
        isError: false,
        redirect: true
      });
    } catch (error) {
      console.error("Error en registro", error);
      setModal({
        isOpen: true,
        title: 'Error de Registro',
        message: 'No se pudo crear la cuenta: ' + (error.response?.data || "Intente de nuevo"),
        isError: true,
        redirect: false
      });
    }
  };

  const closeModal = () => {
    setModal({ ...modal, isOpen: false });
    if (modal.redirect) {
      navigate('/login');
    }
  };

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  return (
    <div className="auth-container">
      <Modal 
        isOpen={modal.isOpen} 
        onClose={closeModal} 
        title={modal.title} 
        message={modal.message} 
        isError={modal.isError} 
      />
      <Link to="/">
        <img src={logo} alt="Puma Urco Logo" className="auth-logo" style={{ height: '80px' }} />
      </Link>
      <form className="auth-box large" onSubmit={handleRegistro}>
        <h2 className="auth-title">Crea una cuenta</h2>
        
        <div className="form-grid">
          <input type="text" name="nombre" placeholder="Nombre" className="auth-input" onChange={handleChange} required />
          <input type="text" name="apellido" placeholder="Apellido" className="auth-input" onChange={handleChange} required />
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
        
        <input type="email" name="email" placeholder="Correo electrónico" className="auth-input" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Contraseña nueva" className="auth-input" onChange={handleChange} required />
        
        <button type="submit" className="auth-btn-primary">Regístrate</button>
        <Link to="/login" style={{ width: '100%', display: 'block' }}>
          <button type="button" className="auth-btn-secondary">Regresar</button>
        </Link>
      </form>
    </div>
  );
};

export default Registro;
