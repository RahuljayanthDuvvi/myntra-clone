import connection from "../server/connection.js";

// ADD WOMEN PRODUCT
export const addWomenProduct = (req, res) => {

  const {
    brand,
    name,
    price,
    mrp,
    type,
    colors,
    sizes
  } = req.body;

  const query = `
    INSERT INTO women
    (brand, name, price, mrp, type)
    VALUES (?, ?, ?, ?, ?)
  `;

  connection.query(
    query,
    [brand, name, price, mrp, type],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.json({ success: false });
      }

      const productId = result.insertId;

      // IMAGES
      if (req.files?.length) {

        const values = req.files.map(
          f => [productId, f.filename]
        );

        connection.query(
          "INSERT INTO product_images (product_id, image) VALUES ?",
          [values]
        );
      }

      // COLORS
      if (colors) {

        const arr = JSON.parse(colors);

        const values = arr.map(
          c => [productId, c]
        );

        connection.query(
          "INSERT INTO product_colors (product_id, color) VALUES ?",
          [values]
        );
      }

      // SIZES
      if (sizes) {

        const arr = JSON.parse(sizes);

        const values = arr.map(
          s => [productId, s, 10]
        );

        connection.query(
          "INSERT INTO product_sizes (product_id, size, stock) VALUES ?",
          [values]
        );
      }

      res.json({ success: true });
    }
  );
};

// GET WOMEN PRODUCTS
export const getWomenProducts = (req, res) => {

  const query = `
    SELECT w.*,

    (
      SELECT image
      FROM product_images
      WHERE product_id = w.id
      LIMIT 1
    ) AS image

    FROM women w
  `;

  connection.query(query, (err, result) => {

    if (err) {
      console.log(err);
      return res.json({ success: false });
    }

    res.json({
      success: true,
      data: result
    });

  });
};

// GET SINGLE PRODUCT
export const getWomenProductById = (req, res) => {

  const { id } = req.params;

  connection.query(
    "SELECT * FROM women WHERE id=?",
    [id],
    (err, product) => {

      connection.query(
        "SELECT image FROM product_images WHERE product_id=?",
        [id],
        (err, images) => {

          connection.query(
            "SELECT color FROM product_colors WHERE product_id=?",
            [id],
            (err, colors) => {

              connection.query(
                "SELECT size FROM product_sizes WHERE product_id=?",
                [id],
                (err, sizes) => {

                  res.json({
                    success: true,
                    product: product[0],
                    images,
                    colors,
                    sizes
                  });

                }
              );
            }
          );
        }
      );
    }
  );
};