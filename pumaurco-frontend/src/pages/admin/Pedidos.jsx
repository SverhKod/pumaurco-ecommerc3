import React from 'react';

const Pedidos = () => {
  return (
    <div className="admin-page">
      <h1 className="admin-title">Gestion de Pedidos</h1>
      
      <div className="dashboard-grid four-cols">
        <div className="dashboard-card small">
          <h4>Pedidos Totales</h4>
          <p className="card-value">124</p>
        </div>
        <div className="dashboard-card small">
          <h4>Recibidos</h4>
          <p className="card-value">85</p>
        </div>
        <div className="dashboard-card small">
          <h4>Pendientes</h4>
          <p className="card-value">39</p>
        </div>
        <div className="dashboard-card small">
          <h4>Total del dia</h4>
          <p className="card-value">12</p>
        </div>
      </div>

      <div className="toolbar mt-20">
        <input type="text" placeholder="Buscar pedido por ID..." className="admin-input full-width" />
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID Pedido</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th>Monto Total</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#1024</td>
              <td>Club Deportivo Los Leones</td>
              <td>12/06/2026</td>
              <td>S/. 1,500.00</td>
              <td><span className="status-badge warning">Pendiente</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Pedidos;
