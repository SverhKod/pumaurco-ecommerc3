import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Clientes = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:8080/api/usuarios', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUsuarios(response.data);
      } catch (error) {
        console.error("Error al obtener usuarios:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsuarios();
  }, []);
  return (
    <div className="admin-page">
      <h1 className="admin-title">Gestion de Clientes</h1>
      
      <div className="toolbar">
        <div className="toolbar-actions">
          <button className="btn-dark">+ Añadir Cliente</button>
          <button className="btn-outline">Importar</button>
          <button className="btn-outline">Exportar</button>
        </div>
      </div>

      <div className="content-with-sidebar">
        <div className="filters-sidebar">
          <h3>Filtros</h3>
          <div className="filter-group">
            <label>1. Categoria</label>
            <select className="admin-select full-width">
              <option>Todos</option>
              <option>Mayorista</option>
              <option>Minorista</option>
            </select>
          </div>
          <div className="filter-group">
            <label>2. Estado</label>
            <select className="admin-select full-width">
              <option>Activo</option>
              <option>Inactivo</option>
            </select>
          </div>
        </div>
        
        <div className="table-container flexible">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>DNI / RUC</th>
                <th>Género</th>
                <th>Dirección</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={{textAlign: 'center'}}>Cargando usuarios...</td></tr>
              ) : usuarios.length === 0 ? (
                <tr><td colSpan="6" style={{textAlign: 'center'}}>No hay usuarios registrados</td></tr>
              ) : (
                usuarios.map(usuario => (
                  <tr key={usuario.id}>
                    <td>{usuario.nombre}</td>
                    <td>{usuario.apellido}</td>
                    <td>-</td> {/* DNI no guardado aún */}
                    <td>-</td> {/* Género no guardado aún */}
                    <td>{usuario.email}</td> {/* Mostrar email en lugar de dirección */}
                    <td>
                      <span className={`status-badge ${usuario.rol === 'ADMIN' ? 'warning' : 'success'}`}>
                        {usuario.rol}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Clientes;
