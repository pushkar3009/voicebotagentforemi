import Link from "next/link";

export default function Dashboard() {
  const customers = [
    { id: 1, name: "Rahul Sharma", emi: 2500, due: "20 Aug 2025" },
    { id: 2, name: "Priya Verma", emi: 3200, due: "22 Aug 2025" },
    { id: 3, name: "Amit Singh", emi: 1500, due: "25 Aug 2025" },
  ];

  return (
    <div className="p-8 bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-700 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">📊 EMI Dashboard</h1>

          {/* Analytics Button */}
          <Link
            href="/analytics"
            className="px-5 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg shadow-lg transition"
          >
            View Analytics
          </Link>
        </div>

        {/* Customer EMI Cards */}
        <div className="grid gap-4">
          {customers.map((c) => (
            <div
              key={c.id}
              className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-md p-6 rounded-xl flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-white">{c.name}</p>
                <p className="text-sm text-gray-200">
                  EMI: ₹{c.emi} | Due: {c.due}
                </p>
              </div>
              <Link
                href={`/call/${c.id}`}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-md transition"
              >
                Simulate Call
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
