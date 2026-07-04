import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/productDetails.scss";

function ProductDetails() {
  const { id, type } = useParams();
  const navigate = useNavigate();
const [sizes, setSizes] = useState([]);
  const [product, setProduct] = useState(null);
  const [images, setImages] = useState([]);
  const [colors, setColors] = useState([]);
  const [selectedSize, setSelectedSize] = useState(null);

  useEffect(() => {
    if (!id || !type) return;

let url = "";

if (type === "shirt") {
  url = `http://localhost:5000/api/shirt/${id}`;
}
else if (type === "tshirt") {
  url = `http://localhost:5000/api/tshirt/${id}`;
}
else if (type === "kurti") {
  url = `http://localhost:5000/api/kurti/${id}`;
}

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setProduct(data.product);
        setImages(data.images);
        setColors(data.colors);
        setSizes(data.sizes);
      });
  }, [id, type]);

  //  SAFE PLACE FOR CONDITION
  if (!id || !type) return null;

  console.log("PRODUCT DETAILS RUNNING", id, type);

  if (!product) return <h2>Loading...</h2>;

 const handleAddToCart = async () => {
  if (!selectedSize) {
    alert("Please select size");
    return;
  }

  const token = sessionStorage.getItem("token");

  if (!token) {
    alert("Please login first");
    navigate("/Login");
    return;
  }

  const res = await fetch("http://localhost:5000/api/add-cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({
      product_id: product.id,
      size: selectedSize,
      type: type 
    })
  });

  const data = await res.json();
  console.log("CART RESPONSE:", data);

  if (data.success) {
    alert("Added to cart");
  } else {
    alert("Something went wrong");
  }
};

  return (
    <div className="product-page">
      <div className="left">
        {images.map((img, index) => (
          <img
            key={index}
            src={`http://localhost:5000/uploads/images/${img.image}`}
            alt="product"
          />
        ))}
      </div>

      <div className="right">
        <h2 className="brand">{product.brand}</h2>
        <p className="name">{product.name}</p>

        <div className="rating">⭐ 4.1 | 200 Ratings</div>

        <div className="price">
          ₹{product.price}
          <span className="mrp">₹{product.mrp}</span>
          <span className="off">
            ({Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF)
          </span>
        </div>

        <p className="tax">inclusive of all taxes</p>

        <div className="colors">
          {colors.map((c, i) => (
            <button key={i}>{c.color}</button>
          ))}
        </div>

        <h4>SELECT SIZE</h4>

       <div className="sizes">
  {sizes.map((s, i) => (
    <button
      key={i}
      onClick={() => setSelectedSize(s.size)}
      className={selectedSize === s.size ? "active" : ""}
    >
      {s.size}
    </button>
  ))}
</div>

        <button onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;