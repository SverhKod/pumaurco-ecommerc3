import React from 'react';

const Clientes = () => {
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
              <tr>
                <td>Carlos</td>
                <td>Mendoza</td>
                <td>12345678</td>
                <td>Masculino</td>
                <td>Av. Central 456</td>
                <td><span className="status-badge success">Activo</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Clientes;
