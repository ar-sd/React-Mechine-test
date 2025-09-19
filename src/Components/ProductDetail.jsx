import React from "react";
import { useParams, Link } from "react-router-dom";
import "./styles.css"

function ProductDetail({ products }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div className="detail">
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} />
      <p><b>ID:</b> {product.id}</p>
      <p><b>Price:</b> ₹{product.price}</p>
      <p><b>Description:</b> {product.description}</p>
      <Link to="/" className="btn" >Back to Products</Link>
    </div>
  );
}

export default ProductDetail;
