import React from 'react';

const ProductCard = ({ title, price, imagen }) => {
  return (
    <div className="product-card">
      {imagen ? (
        <img src={imagen} alt={title} style={{ width: '100%', height: '200px', objectFit: 'cover', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }} />
      ) : (
        <div className="card-img-placeholder"></div>
      )}
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <div className="card-price">S/. {price}</div>
        <button className="card-btn">Añadir</button>
      </div>
    </div>
  );
};

export default ProductCard;
