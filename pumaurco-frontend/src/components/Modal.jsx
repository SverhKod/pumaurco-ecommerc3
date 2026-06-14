import React from 'react';

const Modal = ({ isOpen, onClose, title, message, isError }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3 className={isError ? "modal-title error" : "modal-title success"}>
          {title}
        </h3>
        <p className="modal-message">{message}</p>
        <button className="modal-btn" onClick={onClose}>
          Aceptar
        </button>
      </div>
    </div>
  );
};

export default Modal;
