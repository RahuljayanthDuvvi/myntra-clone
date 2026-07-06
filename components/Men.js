import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/shirts.scss";

function Shirts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [sortBy, setSortBy] = useState("recommended");

  useEffect(() => {
    fetch("http://localhost:5000/api/shirts")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.success) {
          setProducts(data.data);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  let filteredProducts = [...products];

  // Brand Filter
  if (selectedBrands.length > 0) {
    filteredProducts = filteredProducts.filter((item) =>
      selectedBrands.includes(item.brand)
    );
  }

  // Price Filter
  if (selectedPrices.length > 0) {
    filteredProducts = filteredProducts.filter((item) => {
      const price = Number(item.price);

      return selectedPrices.some((range) => {
        if (range === "under500") return price < 500;
        if (range === "500-1000") return price >= 500 && price <= 1000;
        if (range === "1000+") return price > 1000;

        return false;
      });
    });
  }

  // Sorting
  if (sortBy === "low") {
    filteredProducts.sort((a, b) => Number(a.price) - Number(b.price));
  }

  if (sortBy === "high") {
    filteredProducts.sort((a, b) => Number(b.price) - Number(a.price));
  }

  // Dynamic Brand List
  const brands = [...new Set(products.map((item) => item.brand))];

  return (
    <div className="shirts-page">

      /* LEFT FILTERS */

      <div className="filters">

        <h4>FILTERS</h4>

        <div>
          <h5>Brand</h5>

          {brands.map((brand) => (
            <label key={brand}>
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedBrands([...selectedBrands, brand]);
                  } else {
                    setSelectedBrands(
                      selectedBrands.filter((b) => b !== brand)
                    );
                  }
                }}
              />

              {brand}
            </label>
          ))}
        </div>

        <div>

          <h5>Price</h5>

          <label>
            <input
              type="checkbox"
              checked={selectedPrices.includes("under500")}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedPrices([...selectedPrices, "under500"]);
                } else {
                  setSelectedPrices(
                    selectedPrices.filter((p) => p !== "under500")
                  );
                }
              }}
            />
            Under ₹500
          </label>

          <label>
            <input
              type="checkbox"
              checked={selectedPrices.includes("500-1000")}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedPrices([...selectedPrices, "500-1000"]);
                } else {
                  setSelectedPrices(
                    selectedPrices.filter((p) => p !== "500-1000")
                  );
                }
              }}
            />
            ₹500 - ₹1000
          </label>

          <label>
            <input
              type="checkbox"
              checked={selectedPrices.includes("1000+")}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedPrices([...selectedPrices, "1000+"]);
                } else {
                  setSelectedPrices(
                    selectedPrices.filter((p) => p !== "1000+")
                  );
                }
              }}
            />
            Above ₹1000
          </label>

        </div>

      </div>

      /* RIGHT PRODUCTS */

      <div className="products">

        <div className="top-bar">

          <h4>Men Shirts</h4>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recommended">
              Sort by: Recommended
            </option>

            <option value="low">
              Price: Low to High
            </option>

            <option value="high">
              Price: High to Low
            </option>

          </select>

        </div>

        <div className="grid">

          {filteredProducts.map((item) => (

            <div
              className="card"
              key={item.id}
              onClick={() => navigate(`/product/shirt/${item.id}`)}
            >

              <img
                src={`http://localhost:5000/uploads/images/${item.image}`}
                alt={item.name}
              />

              <h5>{item.brand}</h5>

              <p>{item.name}</p>

              <p>₹{item.price}</p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Shirts;
