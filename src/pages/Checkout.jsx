import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import axios from "axios";

export default function Checkout() {
  const { cart, totalPrice } = useContext(CartContext);

  const handlePayment = async () => {
    try {
      // Step 1: Create order in backend
      const res = await axios.post("https://stationeryai-backend.onrender.com/create-order", {
        amount: totalPrice,
      });

      const { order_id, amount, currency, key } = res.data;

      // Step 2: Razorpay options
      const options = {
        key: key,
        amount: amount,
        currency: currency,
        name: "StationeryAI Mart",
        description: "Stationery Purchase",
        order_id: order_id,
handler: async function (response) {
  try {
    // Step 1: verify payment
    await axios.post("https://stationeryai-backend.onrender.com/verify-payment", {
      razorpay_order_id: response.razorpay_order_id,
      razorpay_payment_id: response.razorpay_payment_id,
      razorpay_signature: response.razorpay_signature,
    });

    // Step 2: Update stock + Insert sales for each cart item
    for (let item of cart) {
      // Update stock
      await axios.put("https://stationeryai-backend.onrender.com/update-stock", {
        product_id: item.id,
        quantity: item.quantity,
      });

      // Insert sales record
      const totalAmount = item.price * item.quantity;
      const profit = totalAmount * 0.2; // 20% profit assumption

      await axios.post("https://stationeryai-backend.onrender.com/add-sales", {
        product_name: item.name,
        category: item.category,
        quantity_sold: item.quantity,
        price: item.price,
        total_amount: totalAmount,
        profit: profit,
      });
    }

    // Step 3: Clear cart
    localStorage.removeItem("cart");

    alert("Payment Successful ✅ Sales saved & Stock updated!");
    window.location.href = "/reports";

  } catch (err) {
    console.log(err);
    alert("Payment success but backend update failed ❌");
  }
},


        prefill: {
          name: "Customer",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#000000",
        },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } catch (error) {
      console.log(error);
      alert("Error in payment setup ❌");
    }
  };

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">Checkout</h2>

      {cart.length === 0 ? (
        <p className="text-gray-600">No items in cart.</p>
      ) : (
        <div className="border p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

          {cart.map((item) => (
            <p key={item.id} className="text-gray-700">
              {item.name} × {item.quantity} = ₹{item.price * item.quantity}
            </p>
          ))}

          <h2 className="text-xl font-bold mt-4">
            Total Amount: ₹{totalPrice}
          </h2>

          <button
            onClick={handlePayment}
            className="mt-5 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
          >
            Pay with Razorpay
          </button>
        </div>
      )}
    </div>
  );
}
