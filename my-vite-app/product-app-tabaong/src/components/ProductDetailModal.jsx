import React from "react";

function ProductDetailModal({ product, onClose }) {
  const subtotal = product.price * product.quantity;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <img src={product.image} alt={product.name} className="modal-img" />
        <h2>{product.name}</h2>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Description:</strong> {product.description}</p>
        <p><strong>Rating:</strong> ⭐ {product.rating}</p>
        <p><strong>Price:</strong> ₱{product.price.toLocaleString()}</p>
        <p><strong>In Stock:</strong> {product.quantity}</p>
        <p><strong>Subtotal:</strong> ₱{subtotal.toLocaleString()}</p>

        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default ProductDetailModal;
