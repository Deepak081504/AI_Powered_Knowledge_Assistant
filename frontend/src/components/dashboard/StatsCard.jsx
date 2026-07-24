import { TrendingUp } from "lucide-react";

export default function StatsCard({
  title,
  value,
  icon,
  color = "from-indigo-600 to-purple-600",
  percentage = "+0%",
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-6 hover:border-indigo-500 transition-all duration-300 shadow-xl">

      {/* Background Glow */}

      <div
        className={`absolute -right-10 -top-10 w-36 h-36 rounded-full bg-gradient-to-r ${color} blur-3xl opacity-20`}
      />

      {/* Content */}

      <div className="relative z-10">

        <div className="flex justify-between items-center">

          <div>

            <p className="text-gray-400 text-sm">
              {title}
            </p>

            <h2 className="text-4xl font-bold text-white mt-3">
              {value}
            </h2>

          </div>

          <div
            className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${color} flex items-center justify-center text-white shadow-lg`}
          >
            {icon}
          </div>

        </div>

        <div className="flex items-center gap-2 mt-6">

          <TrendingUp
            size={18}
            className="text-green-400"
          />

          <span className="text-green-400 font-medium">
            {percentage}
          </span>

          <span className="text-gray-500 text-sm">
            vs last month
          </span>

        </div>

      </div>

    </div>
  );
}