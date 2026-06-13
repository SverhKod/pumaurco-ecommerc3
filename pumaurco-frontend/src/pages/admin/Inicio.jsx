import React from 'react';
import { FiPlusSquare, FiRefreshCcw, FiFileText } from 'react-icons/fi';

const Inicio = () => {
  return (
    <div className="admin-page">
      <h1 className="admin-title text-center">Bienvenidos al Sistema De Gestion</h1>

      <div className="dashboard-grid top-grid">
        <div className="dashboard-card">
          <h3>$ Ventas del día</h3>
          <p className="card-value">S/. 1,250.00</p>
        </div>
        <div className="dashboard-card">
          <h3>Pedidos por vencer</h3>
          <p className="card-value text-red">5</p>
        </div>
        <div className="dashboard-card">
          <h3>Materia prima en stock</h3>
          <p className="card-value">Adecuado</p>
        </div>
      </div>

      <div className="dashboard-grid action-grid">
        <button className="action-card">
          <FiPlusSquare className="action-icon" />
          <span>Registrar venta</span>
        </button>
        <button className="action-card">
          <FiRefreshCcw className="action-icon" />
          <span>Actualizar Pedidos</span>
        </button>
        <button className="action-card">
          <FiFileText className="action-icon" />
          <span>Reportes</span>
        </button>
      </div>

      <div className="table-container">
        <h2 className="table-title">Pedidos Proximos a vencer</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Pedidos</th>
              <th>Fecha de Entrega</th>
              <th>Estado de la entrega</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Uniforme Completo</td>
              <td>#1024 - Club Deportivo</td>
              <td>15/06/2026</td>
              <td><span className="status-badge warning">Pendiente</span></td>
            </tr>
            <tr>
              <td>Polos Sublimados</td>
              <td>#1025 - Colegio San Juan</td>
              <td>16/06/2026</td>
              <td><span className="status-badge warning">En proceso</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inicio;
