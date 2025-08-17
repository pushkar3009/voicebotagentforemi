import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { name: "Calls Made", value: 15 },
  { name: "Payments Received", value: 9 },
  { name: "Success Rate (%)", value: 60 },
];

export default function Analytics() {
  return (
    <div className="p-8 bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">📈 Analytics Dashboard</h1>

          {/* Back to Dashboard */}
          <Link
            href="/dashboard"
            className="px-5 py-2 bg-gray-800 hover:bg-gray-900 text-white font-medium rounded-lg shadow-lg transition"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Chart */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-xl shadow-lg flex justify-center">
          <BarChart width={500} height={300} data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#60a5fa" />
          </BarChart>
        </div>
      </div>
    </div>
  );
}
