import { Link } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";

export default function ProductCard({ p }) {
  const { add } = useCart();

  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col">
      <Link to={`/products/${p._id}`}>
        <img src={p.image} alt={p.name} className="h-48 w-full object-cover rounded-lg" />
      </Link>
      <div className="mt-3 flex-1">
        <h3 className="font-semibold">{p.name}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{p.description}</p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-bold">${p.price.toFixed(2)}</span>
        <button
          onClick={() => add(p, 1)}
          className="px-3 py-2 rounded-lg bg-black text-white hover:opacity-90"
        >
          Add
        </button>
      </div>
    </div>
  );
}
