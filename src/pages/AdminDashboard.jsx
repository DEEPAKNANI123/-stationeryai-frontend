import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [prediction, setPrediction] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPrediction = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://stationeryai-backend.onrender.com/predict-demand");
      setPrediction(res.data);
    } catch (error) {
      console.log(error);
      alert("Error fetching prediction data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrediction();
  }, []);

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">Admin Demand Prediction 📊</h2>

      {loading ? (
        <p className="text-gray-600">Loading prediction...</p>
      ) : prediction.message ? (
        <p className="text-gray-600">{prediction.message}</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {prediction.map((item, index) => (
            <div key={index} className="border p-5 rounded shadow">
              <h3 className="text-lg font-semibold">{item.product_name}</h3>
              <p className="text-gray-700 font-bold">
                Predicted Demand: {item.predicted_demand} units
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
