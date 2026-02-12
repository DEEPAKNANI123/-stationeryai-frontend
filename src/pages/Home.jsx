import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-100 via-white to-gray-200 px-6">
      <div className="text-center max-w-2xl bg-white shadow-xl rounded-2xl p-10 border">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
          Welcome to <span className="text-blue-600">StationeryAI Mart</span> ✏️
        </h2>

        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          Buy pens, notebooks, files and more. Get smart AI recommendations,
          track sales analytics, manage stock, and pay securely using Razorpay.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/products"
            className="bg-black text-white px-6 py-3 rounded-xl font-semibold shadow hover:bg-gray-800 transition"
          >
            Shop Products 🛒
          </Link>

          <Link
            to="/ai"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold shadow hover:bg-blue-700 transition"
          >
            AI Recommend 🤖
          </Link>

          <Link
            to="/reports"
            className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold shadow hover:bg-green-700 transition"
          >
            View Reports 📊
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div className="p-4 rounded-xl bg-gray-50 border">
            <h3 className="font-bold text-gray-900">AI Suggestions</h3>
            <p className="text-sm text-gray-600">
              Smart recommendations based on budget & purpose.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-gray-50 border">
            <h3 className="font-bold text-gray-900">Razorpay Billing</h3>
            <p className="text-sm text-gray-600">
              Secure payments using UPI, Cards, Wallets.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-gray-50 border">
            <h3 className="font-bold text-gray-900">Analytics Dashboard</h3>
            <p className="text-sm text-gray-600">
              Monthly sales, profit/loss, stock prediction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
