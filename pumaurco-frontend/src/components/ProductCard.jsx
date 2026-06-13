import React from 'react';

const ProductCard = ({ title, price }) => {
  return (
    <div className="product-card">
      <div className="card-img-placeholder"></div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <div className="card-price">S/. {price}</div>
        <button className="card-btn">Añadir</button>
      </div>
    </div>
  );
};

export default ProductCard;
