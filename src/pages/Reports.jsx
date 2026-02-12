import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

export default function Reports() {
  const [monthlyReport, setMonthlyReport] = useState([]);
  const [stockReport, setStockReport] = useState([]);
  const [stockAlerts, setStockAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    try {
      const monthlyRes = await axios.get("https://stationeryai-backend.onrender.com/monthly-report");
      const stockRes = await axios.get("https://stationeryai-backend.onrender.com/stock-report");
      const alertRes = await axios.get("https://stationeryai-backend.onrender.com/stock-alert");

      if (monthlyRes.data.message) {
        setMonthlyReport([]);
      } else {
        setMonthlyReport(monthlyRes.data);
      }

      if (stockRes.data.message) {
        setStockReport([]);
      } else {
        setStockReport(stockRes.data);
      }

      if (alertRes.data.message) {
        setStockAlerts([]);
      } else {
        setStockAlerts(alertRes.data);
      }
    } catch (err) {
      console.log(err);
      alert("Backend not running or API error!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // Totals
  const totalSales = monthlyReport.reduce(
    (sum, item) => sum + item.total_sales,
    0
  );

  const totalProfit = monthlyReport.reduce(
    (sum, item) => sum + item.total_profit,
    0
  );

  // No sales UI
  if (!loading && monthlyReport.length === 0) {
    return (
      <div className="p-10 min-h-screen bg-gradient-to-r from-gray-100 via-white to-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">📊 Admin Reports Dashboard</h2>

          <button
            onClick={() => {
              setLoading(true);
              fetchReports();
            }}
            className="bg-black text-white px-5 py-2 rounded-lg shadow hover:bg-gray-800 transition"
          >
            🔄 Refresh Reports
          </button>
        </div>

        <div className="bg-white border shadow-lg rounded-xl p-10 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            No Sales Data Available
          </h3>
          <p className="text-gray-600 text-lg">
            Reports will appear only after customers purchase products.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-10 min-h-screen bg-gradient-to-r from-gray-100 via-white to-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">📊 Admin Reports Dashboard</h2>

        <button
          onClick={() => {
            setLoading(true);
            fetchReports();
          }}
          className="bg-black text-white px-5 py-2 rounded-lg shadow hover:bg-gray-800 transition"
        >
          🔄 Refresh Reports
        </button>
      </div>

      {loading ? (
        <p className="text-gray-600">Loading reports...</p>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="border rounded-xl shadow-lg p-5 bg-white">
              <h3 className="text-lg font-semibold text-gray-700">
                Total Revenue
              </h3>
              <p className="text-2xl font-bold text-green-700">
                ₹{totalSales.toFixed(2)}
              </p>
            </div>

            <div className="border rounded-xl shadow-lg p-5 bg-white">
              <h3 className="text-lg font-semibold text-gray-700">
                Total Profit
              </h3>
              <p className="text-2xl font-bold text-blue-700">
                ₹{totalProfit.toFixed(2)}
              </p>
            </div>

            <div className="border rounded-xl shadow-lg p-5 bg-white">
              <h3 className="text-lg font-semibold text-gray-700">
                Low Stock Alerts
              </h3>
              <p className="text-2xl font-bold text-red-700">
                {stockAlerts.length}
              </p>
            </div>
          </div>

          {/* Monthly Sales Chart */}
          <div className="border rounded-xl shadow-lg p-6 mb-10 bg-white">
            <h3 className="text-xl font-bold mb-4">📅 Monthly Sales Report</h3>

            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer>
                <LineChart data={monthlyReport}>
                  <Line type="monotone" dataKey="total_sales" strokeWidth={3} />
                  <CartesianGrid stroke="#ccc" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Profit Chart */}
          <div className="border rounded-xl shadow-lg p-6 mb-10 bg-white">
            <h3 className="text-xl font-bold mb-4">💰 Monthly Profit Report</h3>

            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={monthlyReport}>
                  <Bar dataKey="total_profit" />
                  <CartesianGrid stroke="#ccc" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Low Stock Alerts */}
          <div className="border rounded-xl shadow-lg p-6 mb-10 bg-white">
            <h3 className="text-xl font-bold mb-4 text-red-700">
              ⚠️ Low Stock Alerts
            </h3>

            {stockAlerts.length === 0 ? (
              <p className="text-gray-600">No low stock alerts 🎉</p>
            ) : (
              <ul className="list-disc ml-6 text-gray-700">
                {stockAlerts.map((a, index) => (
                  <li key={index}>
                    <b>{a.product_name}</b> → Remaining: {a.remaining_stock}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Stock Report Table */}
          <div className="border rounded-xl shadow-lg p-6 bg-white">
            <h3 className="text-xl font-bold mb-4">📦 Stock Report</h3>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse border">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="border p-2">Product</th>
                    <th className="border p-2">Category</th>
                    <th className="border p-2">Initial Stock</th>
                    <th className="border p-2">Sold</th>
                    <th className="border p-2">Remaining</th>
                  </tr>
                </thead>

                <tbody>
                  {stockReport.map((item, index) => (
                    <tr key={index} className="text-center">
                      <td className="border p-2">{item.product_name}</td>
                      <td className="border p-2">{item.category}</td>
                      <td className="border p-2">{item.initial_stock}</td>
                      <td className="border p-2">{item.sold_quantity}</td>

                      <td
                        className={`border p-2 font-bold ${
                          item.remaining_stock < 500
                            ? "text-red-600"
                            : "text-green-700"
                        }`}
                      >
                        {item.remaining_stock}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
