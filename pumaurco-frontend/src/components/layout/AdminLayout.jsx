import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FiHome, FiBox, FiUsers, FiShoppingCart, FiDollarSign, FiLogOut, FiUser } from 'react-icons/fi';
import logo from '../../assets/img/logo-dorado.png';

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const nombre = localStorage.getItem('nombre') || 'Usuario';
  const apellido = localStorage.getItem('apellido') || '';
  const rol = localStorage.getItem('rol');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  if (rol !== 'ADMIN') {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px', backgroundColor: '#000', color: '#fff', minHeight: '100vh' }}>
        <h2 style={{ color: '#E63946', fontSize: '2rem', marginBottom: '20px' }}>Acceso Denegado</h2>
        <p style={{ marginBottom: '30px' }}>No tienes permisos de Administrador para ver esta página.</p>
        <Link to="/" style={{ color: '#C5A059', textDecoration: 'underline' }}>Volver al inicio</Link>
      </div>
    );
  }

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <img src={logo} alt="Pumaurco" />
        </div>
        
        <nav className="sidebar-nav">
          <Link to="/admin/inicio" className={`nav-pill ${isActive('/admin/inicio')}`}>
            <FiHome className="nav-icon" /> Inicio
          </Link>
          <Link to="/admin/inventario" className={`nav-pill ${isActive('/admin/inventario')}`}>
            <FiBox className="nav-icon" /> Inventario
          </Link>
          <Link to="/admin/clientes" className={`nav-pill ${isActive('/admin/clientes')}`}>
            <FiUsers className="nav-icon" /> Clientes
          </Link>
          <Link to="/admin/pedidos" className={`nav-pill ${isActive('/admin/pedidos')}`}>
            <FiShoppingCart className="nav-icon" /> Pedidos
          </Link>
          <Link to="/admin/ventas" className={`nav-pill ${isActive('/admin/ventas')}`}>
            <FiDollarSign className="nav-icon" /> Ventas
          </Link>
        </nav>
        
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="btn-return" style={{ cursor: 'pointer', border: 'none' }}>
            <FiLogOut className="nav-icon" /> Salir
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-left">
            <h2 style={{ margin: 0, fontSize: '1.3rem', color: '#111', fontWeight: '800' }}>Panel de Administración</h2>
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

export default AdminLayout;
