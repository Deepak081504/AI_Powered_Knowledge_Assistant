import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AnalyticsChart({ data }) {
  return (
    <div className="bg-slate-900 rounded-3xl p-6 shadow-xl">

      <h2 className="text-2xl font-bold text-white mb-6">
        Monthly Upload Statistics
      </h2>

      <ResponsiveContainer width="100%" height={350}>

        <BarChart data={data}>

          <XAxis dataKey="month" stroke="#ffffff" />

          <YAxis stroke="#ffffff" />

          <Tooltip />

          <Bar
            dataKey="uploads"
            fill="#6366F1"
            radius={[8,8,0,0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}