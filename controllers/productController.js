import connection from "../server/connection.js";

// ADD TSHIRT
export const addProduct = (req, res) => {
  const { brand, name, price, mrp, colors, sizes } = req.body;

  const query = `
    INSERT INTO men_tshirts (brand, name, price, mrp, type)
    VALUES (?, ?, ?, ?, 'tshirt')
  `;

  connection.query(query, [brand, name, price, mrp], (err, result) => {
    if (err) return res.json({ success: false });

    const productId = result.insertId;

    // IMAGES
    if (req.files?.length) {
      const values = req.files.map(f => [productId, f.filename]);
      connection.query(
        "INSERT INTO product_images (product_id, image) VALUES ?",
        [values]
      );
    }

    // COLORS
    if (colors) {
      const arr = JSON.parse(colors);
      const values = arr.map(c => [productId, c]);
      connection.query(
        "INSERT INTO product_colors (product_id, color) VALUES ?",
        [values]
      );
    }

    // SIZES
    if (sizes) {
      const arr = JSON.parse(sizes);
      const values = arr.map(s => [productId, s, 10]);
      connection.query(
        "INSERT INTO product_sizes (product_id, size, stock) VALUES ?",
        [values]
      );
    }

    res.json({ success: true });
  });
};

// GET TSHIRTS
export const getTshirts = (req, res) => {
  const query = `
    SELECT m.*, 
    (SELECT image FROM product_images WHERE product_id = m.id LIMIT 1) AS image
    FROM men_tshirts m
  `;

  connection.query(query, (err, result) => {
    if (err) return res.json({ success: false });
    res.json({ success: true, data: result });
  });
};

// GET SINGLE TSHIRT
export const getProductById = (req, res) => {
  const { id } = req.params;

  connection.query("SELECT * FROM men_tshirts WHERE id=?", [id], (err, product) => {
    connection.query("SELECT image FROM product_images WHERE product_id=?", [id], (err, images) => {
      connection.query("SELECT color FROM product_colors WHERE product_id=?", [id], (err, colors) => {
        connection.query("SELECT size FROM product_sizes WHERE product_id=?", [id], (err, sizes) => {

          res.json({
            success: true,
            product: product[0],
            images,
            colors,
            sizes
          });

        });
      });
    });
  });
};

// ADD TO CART
export const addToCart = (req, res) => {
  const { product_id, size, type } = req.body;
  const user_id = req.user.id;

  console.log("BODY:", req.body);

  const finalType = (type || "shirt").toLowerCase();

  connection.query(
    "INSERT INTO cart (product_id, size, type, quantity, user_id) VALUES (?, ?, ?, 1, ?)",
    [product_id, size, finalType, user_id],
    (err) => {
      if (err) {
        console.log("DB ERROR:", err); // 🔥 ADD THIS
        return res.json({ success: false });
      }

      res.json({ success: true });
    }
  );
};

//  GET CART
export const getCart = (req, res) => {
  const user_id = req.user.id;

  const query = `
    SELECT c.*, 
      COALESCE(t.brand, s.brand) AS brand,
      COALESCE(t.name, s.name) AS name,
      COALESCE(t.price, s.price) AS price,
      COALESCE(t.mrp, s.mrp) AS mrp,
      COALESCE(
        (SELECT image FROM product_images WHERE product_id = t.id LIMIT 1),
        (SELECT image FROM product_images WHERE product_id = s.id LIMIT 1)
      ) AS image
    FROM cart c
    LEFT JOIN men_tshirts t 
      ON c.product_id = t.id AND c.type = 'tshirt'
    LEFT JOIN men_shirts s 
      ON c.product_id = s.id AND c.type = 'shirt'
    WHERE c.user_id = ?
  `;

  connection.query(query, [user_id], (err, result) => {
    if (err) return res.json({ success: false });
    res.json({ success: true, data: result });
  });
};

// UPDATE CART
export const updateCart = (req, res) => {
  const { product_id, action } = req.body;
  const user_id = req.user.id;

  const query =
    action === "increase"
      ? "UPDATE cart SET quantity = quantity + 1 WHERE product_id=? AND user_id=?"
      : "UPDATE cart SET quantity = quantity - 1 WHERE product_id=? AND user_id=?";

  connection.query(query, [product_id, user_id], (err) => {
    if (err) return res.json({ success: false });
    res.json({ success: true });
  });
};

// REMOVE
export const removeCart = (req, res) => {
  const { product_id } = req.body;
  const user_id = req.user.id;

  connection.query(
    "DELETE FROM cart WHERE product_id=? AND user_id=?",
    [product_id, user_id],
    (err) => {
      if (err) return res.json({ success: false });
      res.json({ success: true });
    }
  );
};