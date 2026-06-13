import React from 'react';

const Ventas = () => {
  return (
    <div className="admin-page">
      <h1 className="admin-title">Gestion de Venta</h1>
      
      <div className="dashboard-grid four-cols">
        <div className="dashboard-card small">
          <h4>Ventas del dia</h4>
          <p className="card-value">S/. 1,250</p>
        </div>
        <div className="dashboard-card small">
          <h4>Ventas del mes</h4>
          <p className="card-value">S/. 15,400</p>
        </div>
        <div className="dashboard-card small">
          <h4>Total de ventas</h4>
          <p className="card-value">342</p>
        </div>
        <div className="dashboard-card small">
          <h4>Clientes Nuevos</h4>
          <p className="card-value">28</p>
        </div>
      </div>

      <div className="chart-container mt-20">
        <h2 className="table-title">Tendencia de Ventas</h2>
        <div className="bar-chart-mock">
          <div className="bar-wrapper"><div className="bar" style={{ height: '40%' }}></div><span>Lun</span></div>
          <div className="bar-wrapper"><div className="bar" style={{ height: '60%' }}></div><span>Mar</span></div>
          <div className="bar-wrapper"><div className="bar" style={{ height: '50%' }}></div><span>Mie</span></div>
          <div className="bar-wrapper"><div className="bar" style={{ height: '80%' }}></div><span>Jue</span></div>
          <div className="bar-wrapper"><div className="bar" style={{ height: '100%' }}></div><span>Vie</span></div>
          <div className="bar-wrapper"><div className="bar" style={{ height: '30%' }}></div><span>Sab</span></div>
        </div>
      </div>
    </div>
  );
};

export default Ventas;
