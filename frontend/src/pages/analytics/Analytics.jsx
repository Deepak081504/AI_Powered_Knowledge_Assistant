import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const monthlyUploads = [
  { month: "Jan", documents: 12 },
  { month: "Feb", documents: 20 },
  { month: "Mar", documents: 16 },
  { month: "Apr", documents: 28 },
  { month: "May", documents: 25 },
  { month: "Jun", documents: 35 },
];

const fileTypes = [
  { name: "PDF", value: 55 },
  { name: "DOCX", value: 30 },
  { name: "TXT", value: 15 },
];

const COLORS = [
  "#6366F1",
  "#8B5CF6",
  "#06B6D4",
];

export default function Analytics() {
  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold text-white">
          Analytics
        </h1>

        <p className="text-gray-400 mt-2">
          AI Powered Knowledge Assistant Analytics
        </p>

      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

          <h2 className="text-gray-400">
            Documents
          </h2>

          <h1 className="text-4xl text-white font-bold mt-3">
            245
          </h1>

        </div>

        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

          <h2 className="text-gray-400">
            AI Chats
          </h2>

          <h1 className="text-4xl text-white font-bold mt-3">
            1876
          </h1>

        </div>

        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

          <h2 className="text-gray-400">
            Summaries
          </h2>

          <h1 className="text-4xl text-white font-bold mt-3">
            648
          </h1>

        </div>

        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

          <h2 className="text-gray-400">
            Accuracy
          </h2>

          <h1 className="text-4xl text-green-400 font-bold mt-3">
            98%
          </h1>

        </div>

      </div>

      {/* Charts */}

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Bar Chart */}

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">

          <h2 className="text-white text-2xl font-bold mb-6">
            Monthly Uploads
          </h2>

          <ResponsiveContainer width="100%" height={350}>

            <BarChart data={monthlyUploads}>

              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

              <XAxis dataKey="month" stroke="#CBD5E1" />

              <YAxis stroke="#CBD5E1" />

              <Tooltip />

              <Bar
                dataKey="documents"
                fill="#6366F1"
                radius={[8, 8, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        {/* Pie Chart */}

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">

          <h2 className="text-white text-2xl font-bold mb-6">
            File Types
          </h2>

          <ResponsiveContainer width="100%" height={350}>

            <PieChart>

              <Pie
                data={fileTypes}
                cx="50%"
                cy="50%"
                outerRadius={120}
                dataKey="value"
                label
              >

                {fileTypes.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}