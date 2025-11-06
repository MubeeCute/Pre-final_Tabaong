import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products, updateQuantity, viewDetails }) {
  if (products.length === 0) {
    return <p>No car products available.</p>;
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          updateQuantity={updateQuantity}
          viewDetails={viewDetails}
        />
      ))}
    </div>
  );
}

export default ProductList;
