import { useState } from "react";
import axios from "axios";

export default function AIRecommend() {
  const [purpose, setPurpose] = useState("");
  const [budget, setBudget] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    try {
      setLoading(true);

      const res = await axios.post("https://stationeryai-backend.onrender.com/recommend", {
        purpose: purpose,
        budget: parseInt(budget),
      });

      setRecommendations(res.data);
    } catch (error) {
      console.log(error);
      alert("Error getting recommendations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">AI Stationery Recommendation 🤖</h2>

      <div className="border p-6 rounded shadow w-full md:w-1/2">
        <label className="block mb-2 font-semibold">Purpose</label>
        <input
          type="text"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="Exam / Office / Drawing"
          className="w-full border p-2 rounded mb-4"
        />

        <label className="block mb-2 font-semibold">Budget (₹)</label>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          placeholder="Enter budget"
          className="w-full border p-2 rounded mb-4"
        />

        <button
          onClick={getRecommendations}
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
        >
          Get AI Recommendations
        </button>
      </div>

      <div className="mt-8">
        {loading ? (
          <p className="text-gray-600">Loading recommendations...</p>
        ) : (
          <div>
            <h3 className="text-xl font-bold mb-4">Recommended Products:</h3>

            {recommendations.length === 0 ? (
              <p className="text-gray-600">No recommendations yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendations.map((item) => (
                  <div key={item.id} className="border p-4 rounded shadow">
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <p className="text-gray-700">Category: {item.category}</p>
                    <p className="text-gray-700 font-bold">₹{item.price}</p>
                    <p className="text-gray-600">Stock: {item.stock}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
