import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FiHome, FiShoppingBag, FiUser, FiLogOut } from 'react-icons/fi';
import logo from '../../assets/img/logo-dorado.png';

const ClienteLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const nombre = localStorage.getItem('nombre') || 'Cliente';
  const apellido = localStorage.getItem('apellido') || '';
  const rol = localStorage.getItem('rol');

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  if (!rol || rol !== 'USER') {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px', backgroundColor: '#000', color: '#fff', minHeight: '100vh' }}>
        <h2 style={{ color: '#E63946', fontSize: '2rem', marginBottom: '20px' }}>Acceso Restringido</h2>
        <p style={{ marginBottom: '30px' }}>Debes iniciar sesión como cliente para ver esta página.</p>
        <Link to="/login" style={{ color: '#C5A059', textDecoration: 'underline' }}>Ir al Login</Link>
      </div>
    );
  }

  return (
    <div className="admin-container">
      {/* Usamos las clases del admin sidebar pero con opciones de cliente */}
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <img src={logo} alt="Pumaurco" />
        </div>
        
        <nav className="sidebar-nav">
          <Link to="/cliente/inicio" className={`nav-pill ${isActive('/cliente/inicio')}`}>
            <FiHome className="nav-icon" /> Mi Panel
          </Link>
          <Link to="/cliente/pedidos" className={`nav-pill ${isActive('/cliente/pedidos')}`}>
            <FiShoppingBag className="nav-icon" /> Mis Pedidos
          </Link>
          <Link to="/cliente/perfil" className={`nav-pill ${isActive('/cliente/perfil')}`}>
            <FiUser className="nav-icon" /> Mi Perfil
          </Link>
        </nav>
        
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="btn-return">
            <FiLogOut className="nav-icon" /> Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-left">
            <h2 style={{ margin: 0, fontSize: '1.3rem', color: '#111', fontWeight: '800' }}>Panel de Cliente</h2>
          </div>
          <div className="topbar-right">
            <div className="user-profile">
              <div className="user-info">
                <span className="user-name">{nombre} {apellido}</span>
                <span className="user-role">{rol}</span>
              </div>
              <FiUser className="user-icon" />
            </div>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ClienteLayout;
