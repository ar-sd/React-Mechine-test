import React from "react";
import { Link } from "react-router-dom";
import "./styles.css"


function ProductList({ products }) {
  return (
    <div>
      <h1 className="title">Product List</h1>
      <div className="grid" >
        {products.map((product) => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <Link to={`/product/${product.id}`} className="btn">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
