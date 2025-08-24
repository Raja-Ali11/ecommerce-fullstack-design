import React, { useEffect, useState } from "react";
import { getProducts } from "../services/api.js";
import { useCart } from "../state/CartContext.jsx";

function Products() {
  const { add } = useCart();
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]); 
  const [search, setSearch] = useState(""); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts()
      .then((res) => {
        console.log("Fetched products:", res.data);
        setProducts(res.data);
        setFiltered(res.data); 
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setError("Failed to fetch products");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const result = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search, products]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading products...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px", fontWeight:"bolder", fontSize:"1.3rem" }}>Our Products</h1>

      {/* 🔍 Search Bar */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "50%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        />
      </div>

      {filtered.length === 0 ? (
        <p style={{ textAlign: "center" }}>No products found</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {filtered.map((p) => (
            <div
              key={p._id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center",
                boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img
                src={p.image}
                alt={p.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
              <h2 style={{ margin: "10px 0" }}>{p.name}</h2>
              <p>{p.description}</p>
              <p>
                <strong>${p.price}</strong>
              </p>
              <div className="flex justify-between">
                <p>Stock: {p.stock}</p>
                <button
                  onClick={() => add(p, 1)}
                  className="px-3 py-2 rounded-lg bg-black text-white hover:opacity-90"
                >
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
