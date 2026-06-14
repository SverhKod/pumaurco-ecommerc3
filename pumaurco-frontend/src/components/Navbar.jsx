import React from 'react';
import { FiSearch, FiUser, FiShoppingCart, FiChevronDown, FiChevronRight, FiFacebook, FiInstagram, FiMessageCircle, FiTwitter } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/img/logo-dorado.png';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const rol = localStorage.getItem('rol');

  const handleDashboardRedirect = () => {
    if (rol === 'ADMIN') {
      navigate('/admin/inicio');
    } else if (rol === 'USER') {
      navigate('/cliente/inicio');
    } else {
      navigate('/login');
    }
  };

  return (
    <>
      <div className="topbar">
        <span>¿Necesitas ayuda? Comunicate : +51 965622834 | +51 965618539 | +51 964537760</span>
        <div className="topbar-social">
          <FiFacebook />
          <FiInstagram />
          <FiMessageCircle />
          <FiTwitter />
        </div>
      </div>
      <nav className="navbar">
        <Link to="/" className="nav-logo-link">
          <img src={logo} alt="Puma Urco" style={{ height: '50px', objectFit: 'contain' }} />
        </Link>
        <ul className="nav-menu">
          <li className="dropdown">
            <span className="dropdown-trigger">
              Productos <FiChevronDown />
            </span>
            <ul className="dropdown-content">
              <li className="dropdown-submenu">
                <a href="#">Football <FiChevronRight className="sub-arrow" /></a>
                <ul className="dropdown-content-sub">
                  <li><a href="#">Conjuntos</a></li>
                  <li><a href="#">Polo</a></li>
                  <li><a href="#">Short</a></li>
                  <li><a href="#">Medias</a></li>
                  <li><a href="#">Polo y short</a></li>
                </ul>
              </li>
              <li className="dropdown-submenu">
                <a href="#">Basketball <FiChevronRight className="sub-arrow" /></a>
                <ul className="dropdown-content-sub">
                  <li><a href="#">Conjuntos</a></li>
                  <li><a href="#">Polo</a></li>
                  <li><a href="#">Short</a></li>
                  <li><a href="#">Medias</a></li>
                  <li><a href="#">Polo y short</a></li>
                </ul>
              </li>
              <li className="dropdown-submenu">
                <a href="#">Volleyball <FiChevronRight className="sub-arrow" /></a>
                <ul className="dropdown-content-sub">
                  <li><a href="#">Conjuntos</a></li>
                  <li><a href="#">Polo</a></li>
                  <li><a href="#">Short</a></li>
                  <li><a href="#">Medias</a></li>
                  <li><a href="#">Polo y short</a></li>
                </ul>
              </li>
              <li><a href="#">Sudaderas</a></li>
              <li><a href="#">Pelotas football</a></li>
              <li><a href="#">Pelotas volleyball</a></li>
              <li><a href="#">Pelotas basketball</a></li>
              <li><a href="#">Trofeos</a></li>
            </ul>
          </li>
          
          <li className="dropdown">
            <span className="dropdown-trigger">
              Pedidos de uniformes <FiChevronDown />
            </span>
            <ul className="dropdown-content">
              <li><a href="#">Polos sublimados</a></li>
              <li><a href="#">Polos con costura estampados y bordados</a></li>
            </ul>
          </li>
          
          <li className="dropdown">
            <span className="dropdown-trigger">
              Más <FiChevronDown />
            </span>
            <ul className="dropdown-content">
              <li><a href="#">Hacer una cotización</a></li>
              <li><a href="#">Tablas de tallas</a></li>
              <li><Link to="/sobre-nosotros">Sobre nosotros</Link></li>
              <li><Link to="/contacto">Contáctenos</Link></li>
            </ul>
          </li>
        </ul>
        <div className="nav-actions">
          <div className="search-bar">
            <input type="text" placeholder="Buscar..." />
            <FiSearch className="search-icon" />
          </div>
          <FiShoppingCart className="action-icon" style={{ cursor: 'pointer' }} />
          <div onClick={handleDashboardRedirect} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', backgroundColor: token ? '#C5A059' : 'transparent', padding: token ? '5px 12px' : '0', borderRadius: '20px', color: token ? '#000' : 'inherit' }}>
            <FiUser className="action-icon" style={{ color: token ? '#000' : 'inherit' }} />
            {token && <span style={{ fontWeight: 'bold', fontSize: '0.8rem' }}>Mi Panel</span>}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
