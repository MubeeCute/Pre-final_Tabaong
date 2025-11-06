import React, { useState } from "react";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import ProductDetailModal from "./components/ProductDetailModal";
import "./App.css";

function App() {
  const [products, setProducts] = useState([
  {
    id: 1,
    name: "Alloy Wheel Cleaner",
    category: "Car Care",
    description: "Powerful cleaner for alloy and chrome wheels.",
    rating: 4.7,
    price: 350,
    quantity: 8,
    image: "/images/alloy.jpg",
  },
  {
    id: 2,
    name: "Leather Seat Conditioner",
    category: "Interior",
    description: "Keeps car seats soft and protected.",
    rating: 4.8,
    price: 499,
    quantity: 5,
    image: "/images/leather.jpg",
  },
  {
    id: 3,
    name: "Air Freshener - New Car Scent",
    category: "Interior",
    description: "Brings that new car smell to your ride.",
    rating: 4.5,
    price: 150,
    quantity: 10,
    image: "/images/car.jpg",
  },
  {
    id: 4,
    name: "Car Shampoo",
    category: "Car Wash",
    description: "Gentle shampoo for a glossy finish.",
    rating: 4.6,
    price: 250,
    quantity: 12,
    image: "/images/shampoo.jpg",
  },
  {
    id: 5,
    name: "Tire Shine",
    category: "Car Care",
    description: "Gives your tires a deep, lasting gloss.",
    rating: 4.7,
    price: 299,
    quantity: 6,
    image: "/images/tireshine.jpg",
  },
]);


  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const addProduct = (newProduct) => {
    setProducts([...products, { ...newProduct, id: products.length + 1 }]);
  };

  const updateQuantity = (id, amount) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(0, p.quantity + amount) } : p
      )
    );
  };

  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  // Filter products by category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // Get unique category options
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  return (
    <div className="container">
      <h1>🚗 Car Product Collection</h1>

      <ProductForm addProduct={addProduct} />

      {/* Category Filter */}
      <div className="filter">
        <label>Filter by Category: </label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <ProductList
        products={filteredProducts}
        updateQuantity={updateQuantity}
        viewDetails={setSelectedProduct}
      />

      <div className="summary">
        <h3>Inventory Summary</h3>
        <p>Total Products: {filteredProducts.length}</p>
        <p>Total Value: ₱{totalValue.toLocaleString()}</p>
      </div>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}

export default App;
