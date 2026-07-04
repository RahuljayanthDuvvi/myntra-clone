import express from "express";
import verifyUser from "../middleware/auth.js";
import connection from "../server/connection.js";

const router = express.Router();


// ADD TO CART
router.post("/add", verifyUser, (req, res) => {
  const { product_id, size } = req.body;
  const user_id = req.user.id;

  const checkQuery = `
    SELECT * FROM cart 
    WHERE user_id = ? AND product_id = ? AND size = ?
  `;

  connection.query(checkQuery, [user_id, product_id, size], (err, result) => {
    if (err) return res.status(500).json({ success: false });

    if (result.length > 0) {
      // If already exists → increase quantity
      const updateQuery = `
        UPDATE cart 
        SET quantity = quantity + 1 
        WHERE user_id = ? AND product_id = ? AND size = ?
      `;

      connection.query(updateQuery, [user_id, product_id, size], (err) => {
        if (err) return res.status(500).json({ success: false });

        return res.json({
          success: true,
          message: "Quantity updated"
        });
      });

    } else {
      //  Insert new item
      const insertQuery = `
        INSERT INTO cart (user_id, product_id, size, quantity)
        VALUES (?, ?, ?, 1)
      `;

      connection.query(insertQuery, [user_id, product_id, size], (err) => {
        if (err) return res.status(500).json({ success: false });

        return res.json({
          success: true,
          message: "Added to cart"
        });
      });
    }
  });
});


//  GET CART (WITH PRODUCT DETAILS)
router.get("/", verifyUser, (req, res) => {
  const user_id = req.user.id;

  const query = `
    SELECT c.*, p.tshirt_name AS name, p.tshirt_price AS price, 
           p.tshirt_image AS image, p.tshirt_brandname AS brand,
           1599 AS mrp
    FROM cart c
    JOIN men_tshirts p ON c.product_id = p.id
    WHERE c.user_id = ?
  `;

  connection.query(query, [user_id], (err, result) => {
    if (err) return res.status(500).json({ success: false });

    res.json({
      success: true,
      data: result
    });
  });
});


//  UPDATE CART (INCREASE / DECREASE)
router.post("/update-cart", verifyUser, (req, res) => {
  const { product_id, action } = req.body;
  const user_id = req.user.id;

  const query =
    action === "increase"
      ? `UPDATE cart SET quantity = quantity + 1 WHERE user_id=? AND product_id=?`
      : `UPDATE cart SET quantity = quantity - 1 WHERE user_id=? AND product_id=?`;

  connection.query(query, [user_id, product_id], (err) => {
    if (err) return res.status(500).json({ success: false });

    res.json({ success: true });
  });
});


// REMOVE ITEM
router.post("/remove-cart", verifyUser, (req, res) => {
  const { product_id } = req.body;
  const user_id = req.user.id;

  const query = `DELETE FROM cart WHERE user_id=? AND product_id=?`;

  connection.query(query, [user_id, product_id], (err) => {
    if (err) return res.status(500).json({ success: false });

    res.json({ success: true });
  });
});

export default router;