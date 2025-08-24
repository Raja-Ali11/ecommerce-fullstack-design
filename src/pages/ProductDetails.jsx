import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api.js";
import { useCart } from "../state/CartContext.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const { add } = useCart();

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setP(data));
  }, [id]);

  if (!p) return <div>Loading...</div>;

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <img src={p.image} alt={p.name} className="w-full h-96 object-cover rounded-2xl" />
      <div>
        <h1 className="text-2xl font-bold">{p.name}</h1>
        <p className="text-gray-600 mt-2">{p.description}</p>
        <div className="mt-4 text-2xl font-semibold">${p.price.toFixed(2)}</div>
        <div className="mt-6">
          <button
            onClick={() => add(p, 1)}
            className="px-5 py-3 rounded-xl bg-black text-white"
          >
            Add to Cart
          </button>
        </div>
        <div className="mt-4 text-sm text-gray-500">Category: {p.category} · In stock: {p.stock}</div>
      </div>
    </div>
  );
}
