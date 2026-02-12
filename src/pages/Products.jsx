import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useContext(CartContext);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://stationeryai-backend.onrender.com/products");
      setProducts(res.data);
    } catch (error) {
      console.log("Error fetching products:", error);
      alert("Backend not running or API error!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">Products</h2>

      {loading ? (
        <p className="text-gray-600">Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div key={p.id} className="border p-4 rounded-lg shadow">
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="text-gray-700">Category: {p.category}</p>
              <p className="text-gray-700 font-semibold">₹{p.price}</p>
              <p className="text-gray-600">Stock: {p.stock}</p>

              <button
                onClick={() => addToCart(p)}
                className="mt-3 bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
