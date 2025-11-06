import React, { useState } from "react";

function ProductForm({ addProduct }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    specification: "",
    rating: "",
    price: "",
    quantity: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // simple validation
    const isEmpty = Object.values(formData).some((v) => v.trim() === "");
    if (isEmpty) {
      alert("Please fill out all fields before submitting!");
      return;
    }

    addProduct({
      ...formData,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
      rating: Number(formData.rating),
    });

    setFormData({
      name: "",
      category: "",
      description: "",
      specification: "",
      rating: "",
      price: "",
      quantity: "",
      image: "",
    });
  };

  return (
    <form className="form form-horizontal" onSubmit={handleSubmit}>
      <h2>Add New Product 🚗</h2>

      <div className="form-grid">
        <div className="left-column">
          <div className="form-group">
            <label>Product Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Tire Shine"
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <input
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Car Care"
            />
          </div>

          <div className="form-group">
            <label>Specification</label>
            <input
              name="specification"
              value={formData.specification}
              onChange={handleChange}
              placeholder="e.g. 500ml Bottle"
            />
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="/images/product.jpg"
            />
          </div>
        </div>

        <div className="right-column">
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Short product description"
              rows="5"
            />
          </div>

          <div className="form-inline">
            <div>
              <label>Rating</label>
              <input
                type="number"
                name="rating"
                value={formData.rating}
                onChange={handleChange}
              />
            </div>
            <div>
              <label>Price (₱)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
              />
            </div>
            <div>
              <label>Quantity</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>

      <button type="submit" className="submit-btn">
        Add Product
      </button>
    </form>
  );
}

export default ProductForm;
