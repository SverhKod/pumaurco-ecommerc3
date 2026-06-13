import React from 'react';

const Inventario = () => {
  return (
    <div className="admin-page">
      <h1 className="admin-title">Gestion de Inventario</h1>
      
      <div className="toolbar">
        <div className="toolbar-actions">
          <button className="btn-dark">+ Añadir Producto</button>
          <button className="btn-outline">Importar</button>
          <button className="btn-outline">Exportar</button>
        </div>
        <div className="toolbar-filters">
          <input type="text" placeholder="Buscar producto..." className="admin-input" />
          <select className="admin-select">
            <option value="">Todas las categorias</option>
            <option value="telas">Telas</option>
            <option value="hilos">Hilos</option>
            <option value="prendas">Prendas Terminadas</option>
          </select>
        </div>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Productos</th>
              <th>Categoria</th>
              <th>Stock</th>
              <th>Precio</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tela Deportiva DryFit</td>
              <td>Telas</td>
              <td>150 rollos</td>
              <td>S/. 85.00</td>
              <td><span className="status-badge success">Activo</span></td>
              <td>
                <button className="btn-text">Editar</button> | <button className="btn-text text-red">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventario;
