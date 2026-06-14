import React, { useState, useEffect } from 'react';
import { FiShoppingBag, FiStar, FiClock } from 'react-icons/fi';
import axios from 'axios';
import ProductCard from '../../components/ProductCard';

const InicioCliente = () => {
  const nombre = localStorage.getItem('nombre') || 'Cliente';
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/productos');
        // Mostrar solo los últimos 4 productos en el dashboard
        setProductos(response.data.slice(0, 4));
      } catch (error) {
        console.error("Error fetching productos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductos();
  }, []);

  return (
    <div className="admin-page">
      <div style={{ backgroundColor: '#111', padding: '30px', borderRadius: '12px', color: '#fff', marginBottom: '20px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', color: '#C5A059' }}>¡Hola, {nombre}!</h1>
        <p style={{ fontSize: '1.1rem', color: '#ccc' }}>Bienvenido a tu panel personal de Pumaurco Jamily Sport.</p>
      </div>

      <div className="dashboard-grid top-grid">
        <div className="dashboard-card">
          <h3>Mis Pedidos Activos</h3>
          <div className="card-value text-red">0</div>
          <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '10px' }}>No tienes pedidos en curso</p>
        </div>
        <div className="dashboard-card">
          <h3>Puntos de Recompensa</h3>
          <div className="card-value" style={{ color: '#C5A059' }}>150</div>
          <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '10px' }}>Equivalente a S/. 15.00</p>
        </div>
        <div className="dashboard-card">
          <h3>Artículos en Carrito</h3>
          <div className="card-value">2</div>
          <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '10px' }}>Pendientes de pago</p>
        </div>
      </div>

      <div style={{ marginTop: '40px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Acciones Rápidas</h2>
        <div className="dashboard-grid action-grid">
          <div className="action-card">
            <FiShoppingBag className="action-icon" />
            <span>Ver Catálogo Completo</span>
          </div>
          <div className="action-card">
            <FiClock className="action-icon" />
            <span>Historial de Compras</span>
          </div>
          <div className="action-card">
            <FiStar className="action-icon" />
            <span>Mis Favoritos</span>
          </div>
        </div>
      </div>

      {/* Sección de Catálogo Dinámico */}
      <div style={{ marginTop: '50px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', borderBottom: '2px solid #C5A059', display: 'inline-block', paddingBottom: '5px' }}>
          Recomendados para ti
        </h2>
        {loading ? (
          <p>Cargando productos...</p>
        ) : productos.length === 0 ? (
          <p>No hay productos disponibles por ahora.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
            {productos.map((producto) => (
              <ProductCard 
                key={producto.id} 
                title={producto.nombre} 
                price={producto.precio} 
                imagen={producto.imagen} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InicioCliente;
