import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-black text-white px-8 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-extrabold tracking-wide">
        Stationery<span className="text-blue-500">AI</span> Mart
      </h1>

      <div className="flex gap-6 font-medium">
        <Link to="/" className="hover:text-blue-400 transition">Home</Link>
        <Link to="/products" className="hover:text-blue-400 transition">Products</Link>
        <Link to="/cart" className="hover:text-blue-400 transition">Cart</Link>
        <Link to="/checkout" className="hover:text-blue-400 transition">Checkout</Link>
        <Link to="/ai" className="hover:text-blue-400 transition">AI Recommend</Link>
        <Link to="/admin" className="hover:text-blue-400 transition">Admin</Link>
        <Link to="/reports" className="hover:text-blue-400 transition">Reports</Link>
      </div>
    </div>
  );
}
