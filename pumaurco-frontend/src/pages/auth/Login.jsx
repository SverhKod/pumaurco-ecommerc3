import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import logo from '../../assets/img/logo-dorado.png';
import Modal from '../../components/Modal';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [modal, setModal] = useState({ isOpen: false, title: '', message: '', isError: false });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        email,
        password
      });
      // Guardar el token y datos del usuario
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('nombre', response.data.nombre);
      localStorage.setItem('apellido', response.data.apellido);
      localStorage.setItem('rol', response.data.rol);
      
      if (response.data.rol === 'ADMIN') {
        navigate('/admin/inicio'); 
      } else {
        // Redirigimos a los clientes a la landing o a su perfil
        navigate('/'); 
      }
    } catch (error) {
      console.error("Error al iniciar sesión", error);
      setModal({
        isOpen: true,
        title: 'Error de Autenticación',
        message: 'Credenciales inválidas o correo no registrado.',
        isError: true
      });
    }
  };

  const closeModal = () => setModal({ ...modal, isOpen: false });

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
        <img src={logo} alt="Puma Urco Logo" className="auth-logo" />
      </Link>
      <form className="auth-box" onSubmit={handleLogin}>
        <h2 className="auth-title">Iniciar sesión</h2>
        
        <input 
          type="email" 
          placeholder="Ingrese su correo" 
          className="auth-input" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <input 
          type="password" 
          placeholder="Ingrese su contraseña" 
          className="auth-input" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
        />
        
        <Link to="/recuperar" className="auth-link">Recuperar contraseña</Link>
        
        <button type="submit" className="auth-btn-primary">Iniciar sesión</button>
        <Link to="/registro" style={{ width: '100%', display: 'block' }}>
          <button type="button" className="auth-btn-secondary">Registrarse</button>
        </Link>
      </form>
    </div>
  );
};

export default Login;
