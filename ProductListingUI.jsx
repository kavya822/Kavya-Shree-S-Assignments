import React, { useState } from "react";

const productsData = [
  { id: 1, name: "iPhone", category: "Electronics", price: 800 },
  { id: 2, name: "T-Shirt", category: "Clothing", price: 20 },
  { id: 3, name: "Laptop", category: "Electronics", price: 1200 },
  { id: 4, name: "Shoes", category: "Footwear", price: 50 },
  { id: 5, name: "Jeans", category: "Clothing", price: 40 },
];

function ProductListingUI() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = productsData.filter((product) => {
    return (
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Listing</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filter */}
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Footwear">Footwear</option>
      </select>

      {/* Product Cards */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginTop: "20px",
        }}
      >
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "150px",
            }}
          >
            <h4>{product.name}</h4>
            <p>Category: {product.category}</p>
            <p>₹{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductListingUI;
