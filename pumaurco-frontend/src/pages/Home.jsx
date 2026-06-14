import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/productos');
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <section className="home-section">
        <h2 className="section-title">NUESTROS PRODUCTOS</h2>
        {loading ? (
          <p style={{ textAlign: 'center', margin: '50px 0' }}>Cargando catálogo...</p>
        ) : products.length === 0 ? (
          <p style={{ textAlign: 'center', margin: '50px 0' }}>Aún no hay productos disponibles.</p>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} title={product.nombre} price={product.precio} imagen={product.imagen} />
            ))}
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
};

export default Home;
