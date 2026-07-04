import React, { useEffect, useState } from "react";
import "../styles/kurtis.scss";
import { useNavigate } from "react-router-dom";

function WomenKurtis() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/api/kurtis")
      .then((res) => res.json())
      .then((data) => {

        if (data.success) {
          setProducts(data.data);
        }

      })
      .catch((err) => console.log(err));

  }, []);

  return (

    <div className="products">

      {products.map((item) => (

        <div
          className="card"
          key={item.id}
          onClick={() => navigate(`/product/kurti/${item.id}`)}
        >

          <img
            src={`http://localhost:5000/uploads/images/${item.image}`}
            alt=""
            className="product-img"
          />

          <h4>{item.brand}</h4>

          <p>{item.name}</p>

          <p>₹{item.price}</p>

        </div>

      ))}

    </div>

  );
}

export default WomenKurtis;