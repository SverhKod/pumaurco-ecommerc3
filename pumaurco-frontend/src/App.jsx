import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SobreNosotros from './pages/SobreNosotros';
import Contacto from './pages/Contacto';
import Login from './pages/auth/Login';
import Registro from './pages/auth/Registro';
import Recuperar from './pages/auth/Recuperar';

import AdminLayout from './components/layout/AdminLayout';
import Inicio from './pages/admin/Inicio';
import Inventario from './pages/admin/Inventario';
import Clientes from './pages/admin/Clientes';
import Pedidos from './pages/admin/Pedidos';
import Ventas from './pages/admin/Ventas';

import ClienteLayout from './components/layout/ClienteLayout';
import InicioCliente from './pages/cliente/InicioCliente';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/recuperar" element={<Recuperar />} />
        
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="inicio" element={<Inicio />} />
          <Route path="inventario" element={<Inventario />} />
          <Route path="clientes" element={<Clientes />} />
          <Route path="pedidos" element={<Pedidos />} />
          <Route path="ventas" element={<Ventas />} />
        </Route>
        
        {/* Rutas Protegidas para Cliente */}
        <Route path="/cliente" element={<ClienteLayout />}>
          <Route path="inicio" element={<InicioCliente />} />
          <Route path="pedidos" element={<div style={{padding: '30px'}}>Mis Pedidos (En construcción)</div>} />
          <Route path="perfil" element={<div style={{padding: '30px'}}>Mi Perfil (En construcción)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
