import React, { useEffect, useState } from "react";
import "../styles/cart.scss";

function Cart() {
  const [cart, setCart] = useState([]);

  // LOAD CART
  useEffect(() => {
    const token = sessionStorage.getItem("token");

    fetch("http://localhost:5000/api/cart", {
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setCart(data.data);
        }
      });
  }, []);

  // INCREASE QTY
  const increaseQty = (productId) => {
    const token = sessionStorage.getItem("token");

    fetch("http://localhost:5000/api/update-cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({
        product_id: productId,
        action: "increase"
      })
    });

    // UPDATE UI
    setCart(prev =>
      prev.map(item =>
        item.product_id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // DECREASE QTY
  const decreaseQty = (productId) => {
    const token = sessionStorage.getItem("token");

    const item = cart.find(i => i.product_id === productId);

    if (item.quantity > 1) {
      fetch("http://localhost:5000/api/update-cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
         Authorization: "Bearer " + token
        },
        body: JSON.stringify({
          product_id: productId,
          action: "decrease"
        })
      });

      setCart(prev =>
        prev.map(i =>
          i.product_id === productId
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
      );

    } else {
      // REMOVE ITEM
      fetch("http://localhost:5000/api/remove-cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify({
          product_id: productId
        })
      });

      setCart(prev => prev.filter(i => i.product_id !== productId));
    }
  };

  // CALCULATIONS
 const totalMRP = cart.reduce(
  (acc, item) => acc + item.mrp * item.quantity,
  0
);

const discount = cart.reduce(
  (acc, item) => acc + (item.mrp - item.price) * item.quantity,
  0
);

const platformFee = cart.length > 0 ? 23 : 0;

const total = totalMRP - discount + platformFee;
console.log(cart);

  return (
    <div className="cart-page">

      {/* LEFT */}
      <div className="cart-left">
        {cart.map(item => (
          <div className="cart-item" key={item.id}>

            <img
              src={`http://localhost:5000/uploads/images/${item.image}`}
              alt="product"
            />

            <div className="details">
              <h4>{item.brand}</h4>
              <p>{item.name}</p>

              <div className="meta">
                <span>Size: {item.size}</span>

                {/* QUANTITY CONTROL */}
                <div className="qty-box">
                  <button onClick={() => decreaseQty(item.product_id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.product_id)}>+</button>
                </div>
              </div>

              <div className="price">
                ₹{item.price}
                <span className="mrp">₹1599</span>
                <span className="off">₹900 OFF</span>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* RIGHT */}
      <div className="cart-right">
        <h3>PRICE DETAILS</h3>
        <p>{cart.length} ITEMS</p>

        <div className="row">
          <span>Total MRP</span>
          <span>₹{totalMRP}</span>
        </div>

        <div className="row discount">
          <span>Discount</span>
          <span>-₹{discount}</span>
        </div>

        <div className="row">
          <span>Platform Fee</span>
          <span>₹{platformFee}</span>
        </div>

        <hr />

        <div className="row total">
          <span>Total Amount</span>
          <span>₹{total}</span>
        </div>

        <button className="place-order">PLACE ORDER</button>
      </div>

    </div>
  );
}

export default Cart;