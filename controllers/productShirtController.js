import connection from "../server/connection.js";

// ADD SHIRT
export const addShirt = (req, res) => {
    console.log("BODY:", req.body);   // 👈 ADD THIS
  console.log("FILES:", req.files);
  const { brand, name, price, mrp, colors, sizes } = req.body;

  const query = `
    INSERT INTO men_shirts (brand, name, price, mrp, type)
    VALUES (?, ?, ?, ?, 'shirt')
  `;

  connection.query(query, [brand, name, price, mrp], (err, result) => {
    if (err) return res.json({ success: false });

    const productId = result.insertId;

    if (req.files?.length) {
      const values = req.files.map(f => [productId, f.filename]);
      connection.query(
        "INSERT INTO product_images (product_id, image) VALUES ?",
        [values]
      );
    }

    if (colors) {
      const arr = JSON.parse(colors);
      const values = arr.map(c => [productId, c]);
      connection.query(
        "INSERT INTO product_colors (product_id, color) VALUES ?",
        [values]
      );
    }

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

// GET SHIRTS
export const getShirts = (req, res) => {
  connection.query(
    "SELECT m.*, (SELECT image FROM product_images WHERE product_id = m.id LIMIT 1) AS image FROM men_shirts m",
    (err, result) => {
      if (err) return res.json({ success: false });
      res.json({ success: true, data: result });
    }
  );
};

// GET SINGLE SHIRT
export const getShirtById = (req, res) => {
  const { id } = req.params;

  connection.query("SELECT * FROM men_shirts WHERE id=?", [id], (err, product) => {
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