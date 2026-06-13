import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { FiHome, FiBox, FiUsers, FiShoppingCart, FiDollarSign, FiLogOut, FiUser } from 'react-icons/fi';
import logo from '../../assets/img/logo-dorado.png';

const AdminLayout = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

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
          <Link to="/" className="btn-return">
            <FiLogOut className="nav-icon" /> Regresar
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-right">
            <div className="user-profile">
              <FiUser className="user-icon" />
              <span>Jhojan Stalin</span>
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
