import { useCart } from "../state/CartContext.jsx";

export default function Cart() {
  const { items, remove, clear, total } = useCart();

  if (!items.length) return <div>Your cart is empty.</div>;

  return (
    <div className="space-y-6">
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i._id} className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
            <img src={i.image} alt={i.name} className="w-20 h-16 object-cover rounded-lg" />
            <div className="flex-1">
              <div className="font-semibold">{i.name}</div>
              <div className="text-sm text-gray-600">Qty: {i.qty}</div>
            </div>
            <div className="font-semibold">${(i.price * i.qty).toFixed(2)}</div>
            <button onClick={() => remove(i._id)} className="ml-4 text-red-600 hover:underline">Remove</button>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between">
        <div className="text-xl font-bold">Total: ${total.toFixed(2)}</div>
        <div className="flex gap-3">
          <button onClick={clear} className="px-4 py-2 rounded-lg border">Clear</button>
          <button className="px-4 py-2 rounded-lg bg-black text-white">Checkout</button>
        </div>
      </div>
    </div>
  );
}
