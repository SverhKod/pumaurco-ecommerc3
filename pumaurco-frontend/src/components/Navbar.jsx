import React from 'react';
import { FiSearch, FiUser, FiShoppingCart, FiChevronDown } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import logo from '../assets/img/logo-dorado.png';

const Navbar = () => {
  return (
    <>
      <div className="topbar">
        <span>Contáctenos</span>
        <span>+51 987 654 321 | +51 912 345 678</span>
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
            <div className="dropdown-content">
              <a href="#">Football</a>
              <a href="#">Basketball</a>
              <a href="#">Volleyball</a>
              <a href="#">Sudaderas</a>
              <a href="#">Pelotas</a>
              <a href="#">Trofeos</a>
            </div>
          </li>
          <li>Pedidos de uniformes</li>
          <li>Más</li>
          <li>Sobre nosotros</li>
        </ul>
        <div className="nav-actions">
          <div className="search-bar">
            <input type="text" placeholder="Buscar..." />
            <FiSearch className="search-icon" />
          </div>
          <Link to="/login" style={{ color: 'inherit' }}>
            <FiUser className="action-icon" />
          </Link>
          <FiShoppingCart className="action-icon" />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
