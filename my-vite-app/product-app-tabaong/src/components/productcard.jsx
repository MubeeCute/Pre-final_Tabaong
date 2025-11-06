import React from "react";

function ProductCard({ product, updateQuantity, viewDetails }) {
  const subtotal = product.price * product.quantity;

  return (
    <div className="card">
      <img src={product.image} alt={product.name} className="product-img" />

      <h3>{product.name}</h3>
      <p className="category">{product.category}</p>
      <p>⭐ {product.rating}</p>
      <p className="price">₱{product.price.toLocaleString()}</p>
      <p>
        Qty: {product.quantity}{" "}
        {product.quantity < 5 && (
          <span className="low-stock">(Low Stock)</span>
        )}
      </p>
      <p className="subtotal">
        Subtotal: ₱{subtotal.toLocaleString()}
      </p>

      <div className="buttons">
        <button onClick={() => updateQuantity(product.id, -1)}>-</button>
        <button onClick={() => updateQuantity(product.id, 1)}>+</button>
      </div>

      <button className="details-btn" onClick={() => viewDetails(product)}>
        View Details
      </button>
    </div>
  );
}

export default ProductCard;
