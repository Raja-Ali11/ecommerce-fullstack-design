import { Link } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";

export default function Navbar() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold">Shopsy</Link>
        <div className="flex gap-6">
          <Link to="/" className="relative hover:underline">Home</Link>
          <Link to="/products" className="hover:underline">Products</Link>
          <Link to="/cart" className="relative hover:underline">
            Cart
            {count > 0 && (
              <span className="ml-2 text-sm px-2 py-0.5 rounded-full bg-black text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}
