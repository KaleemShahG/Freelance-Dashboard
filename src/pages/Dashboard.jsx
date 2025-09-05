import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [
      {
        label: "Earnings",
        data: [120, 200, 150, 220, 300],
        borderColor: "rgb(37, 99, 235)",
        backgroundColor: "rgba(37, 99, 235, 0.15)",
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: "rgb(37, 99, 235)",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "#f1f5f9" },
        ticks: { color: "#64748b" },
      },
      x: {
        grid: { display: false },
        ticks: { color: "#64748b" },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-10">
      {/* Header */}
      <header className="mb-8 text-center lg:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-blue-700">
          Freelance Dashboard
        </h1>
        <p className="text-gray-500 mt-1 text-sm sm:text-base">
          Welcome back! Here’s your weekly overview 
        </p>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-6">
          <span className="text-gray-500 text-sm">Active Projects</span>
          <span className="block text-3xl font-bold text-blue-700 mt-2">5</span>
        </div>
        <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-6">
          <span className="text-gray-500 text-sm">Total Earnings</span>
          <span className="block text-3xl font-bold text-green-600 mt-2">
            $990
          </span>
        </div>
        <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-6">
          <span className="text-gray-500 text-sm">Tasks Due</span>
          <span className="block text-3xl font-bold text-red-500 mt-2">3</span>
        </div>
      </section>

      {/* Chart */}
      <section className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            Earnings Trend
          </h2>
          <span className="text-xs sm:text-sm text-gray-400 mt-1 sm:mt-0">
            Last 5 days
          </span>
        </div>
        <div className="h-64 sm:h-72 lg:h-96">
          <Line data={data} options={options} />
        </div>
      </section>
    </div>
  );
}
