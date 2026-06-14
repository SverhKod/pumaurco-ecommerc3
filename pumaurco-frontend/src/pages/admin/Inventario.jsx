import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Inventario = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newProducto, setNewProducto] = useState({
    nombre: '',
    categoria: '',
    stock: '',
    precio: '',
    imagen: ''
  });

  const fetchProductos = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/productos');
      setProductos(response.data);
    } catch (error) {
      console.error("Error al obtener productos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:8080/api/productos/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchProductos(); // Recargar después de borrar
      } catch (error) {
        console.error("Error al eliminar producto:", error);
        alert("Error al eliminar el producto");
      }
    }
  };
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:8080/api/productos', newProducto, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setShowModal(false);
      setNewProducto({ nombre: '', categoria: '', stock: '', precio: '', imagen: '' });
      fetchProductos();
    } catch (error) {
      console.error("Error al crear producto:", error);
      alert("Error al guardar el producto");
    }
  };

  return (
    <div className="admin-page">
      <h1 className="admin-title">Gestion de Inventario</h1>
      
      <div className="toolbar">
        <div className="toolbar-actions">
          <button className="btn-dark" onClick={() => setShowModal(true)}>+ Añadir Producto</button>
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
              <th>Img</th>
              <th>Productos</th>
              <th>Categoria</th>
              <th>Stock</th>
              <th>Precio</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7" style={{textAlign: 'center'}}>Cargando productos...</td></tr>
            ) : productos.length === 0 ? (
              <tr><td colSpan="7" style={{textAlign: 'center'}}>No hay productos en el inventario</td></tr>
            ) : (
              productos.map(producto => (
                <tr key={producto.id}>
                  <td>
                    {producto.imagen ? (
                      <img src={producto.imagen} alt={producto.nombre} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                    ) : (
                      <div style={{ width: '40px', height: '40px', backgroundColor: '#eee', borderRadius: '4px' }}></div>
                    )}
                  </td>
                  <td>{producto.nombre}</td>
                  <td>{producto.categoria || '-'}</td>
                  <td>{producto.stock}</td>
                  <td>S/. {producto.precio}</td>
                  <td>
                    <span className={`status-badge ${producto.stock > 0 ? 'success' : 'warning'}`}>
                      {producto.stock > 0 ? 'En Stock' : 'Agotado'}
                    </span>
                  </td>
                  <td>
                    <button className="btn-text">Editar</button> | 
                    <button className="btn-text text-red" onClick={() => handleDelete(producto.id)}>Eliminar</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '500px' }}>
            <h3 style={{ marginBottom: '20px' }}>Añadir Nuevo Producto</h3>
            <form onSubmit={handleAddSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input type="text" placeholder="Nombre del Producto" className="auth-input" required 
                value={newProducto.nombre} onChange={(e) => setNewProducto({...newProducto, nombre: e.target.value})} />
              <input type="text" placeholder="Categoría (Ej. Telas, Football, Basketball)" className="auth-input" required 
                value={newProducto.categoria} onChange={(e) => setNewProducto({...newProducto, categoria: e.target.value})} />
              <div style={{ display: 'flex', gap: '10px' }}>
                <input type="number" placeholder="Precio (S/.)" className="auth-input" step="0.01" required 
                  value={newProducto.precio} onChange={(e) => setNewProducto({...newProducto, precio: e.target.value})} />
                <input type="number" placeholder="Stock Inicial" className="auth-input" required 
                  value={newProducto.stock} onChange={(e) => setNewProducto({...newProducto, stock: e.target.value})} />
              </div>
              <input type="url" placeholder="URL de la Imagen (https://...)" className="auth-input" required 
                value={newProducto.imagen} onChange={(e) => setNewProducto({...newProducto, imagen: e.target.value})} />
              
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="submit" className="auth-btn" style={{ flex: 1 }}>Guardar</button>
                <button type="button" className="auth-btn" style={{ flex: 1, backgroundColor: '#333' }} onClick={() => setShowModal(false)}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventario;
