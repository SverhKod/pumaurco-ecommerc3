import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

const Home = () => {
  const products = [
    { id: 1, title: 'Camiseta Deportiva Titular', price: '35.00' },
    { id: 2, title: 'Short de Entrenamiento', price: '25.00' },
    { id: 3, title: 'Casaca Impermeable', price: '85.00' },
  ];

  return (
    <div>
      <Navbar />
      <Hero />
      <section className="home-section">
        <h2 className="section-title">PRODUCTOS MÁS VENDIDOS</h2>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} title={product.title} price={product.price} />
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Home;
