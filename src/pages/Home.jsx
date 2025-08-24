import { useEffect, useState } from "react";
import api from "../api.js";
import ProductCard from "../components/ProductCard.jsx";
import { Link } from "react-router-dom";

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api.get("/products").then(({ data }) => {
      const picks = data.filter(d => d.featured).slice(0, 4);
      setFeatured(picks.length ? picks : data.slice(0, 4));
    });
  }, []);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-gradient-to-r from-gray-900 to-gray-700 text-white p-10">
        <h1 className="text-3xl font-bold">Discover Tech Gadgets</h1>
        <p className="mt-2 text-gray-200">Premium Quality, fair prices, fast shipping.</p>
        <Link to="/products" className="inline-block mt-5 px-5 py-3 bg-white text-black rounded-xl">
          Shop Now
        </Link>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Featured</h2>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p._id} p={p} />)}
        </div>
      </section>
    </div>
  );
}
