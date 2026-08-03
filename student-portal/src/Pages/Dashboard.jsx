import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const Dashboard = () => {
  const summary = [
    { title: "Applied", value: 8, color: "bg-blue-300" },
    { title: "Selected", value: 2, color: "bg-green-300" },
    { title: "Pending", value: 3, color: "bg-yellow-300" },
    { title: "Rejected", value: 3, color: "bg-red-300" },
  ];

 

  const pieData = [
    { name: "Selected", value: 2 },
    { name: "Not Selected", value: 6 },
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-green-900 text-white p-8">

  {/* Header */}
  <div className="flex justify-between items-center mb-10">
    <h2 className="text-3xl font-bold">
      Welcome Back 👋
    </h2>

    <button className="bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-xl shadow-lg transition">
      Edit Profile
    </button>
  </div>

  {/* Summary Cards */}
  <div className="grid md:grid-cols-4 gap-6 mb-10">
    {summary.map((item, index) => (
      <div
        key={index}
        className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-lg hover:scale-105 transition"
      >
        <h3 className="text-gray-400">{item.title}</h3>
        <p className="text-3xl font-bold mt-2">{item.value}</p>
      </div>
    ))}
  </div>

  {/* Profile Completion */}
  <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 shadow mb-10">
    <h3 className="font-semibold mb-3 text-gray-300">
      Profile Completion
    </h3>

    <div className="w-full bg-gray-700 h-3 rounded-full">
      <div
        className="bg-orange-500 h-3 rounded-full"
        style={{ width: "75%" }}
      ></div>
    </div>

    <p className="mt-2 text-sm text-gray-400">
      75% Completed
    </p>
  </div>

  <div className="grid md:grid-cols-2 gap-8">

    {/* Recommended Jobs */}
    <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 shadow">
      <h3 className="text-xl font-semibold mb-6">
        Recommended For You 🎯
      </h3>

      <div className="space-y-5">
        <div className="p-4 bg-black/40 rounded-xl border border-white/10 hover:border-orange-500 transition">
          <p className="font-semibold">
            Frontend Developer - <span className="text-green-400">85% Match</span>
          </p>
          <button className="mt-3 bg-orange-500 px-4 py-1 rounded-lg hover:bg-orange-600 transition">
            Apply
          </button>
        </div>

        <div className="p-4 bg-black/40 rounded-xl border border-white/10 hover:border-orange-500 transition">
          <p className="font-semibold">
            Backend Developer - <span className="text-yellow-400">72% Match</span>
          </p>
          <button className="mt-3 bg-orange-500 px-4 py-1 rounded-lg hover:bg-orange-600 transition">
            Apply
          </button>
        </div>
      </div>
    </div>

    {/* Placement Statistics */}
    <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 shadow flex flex-col items-center">
      <h3 className="text-xl font-semibold mb-6">
        Placement Statistics 📊
      </h3>

      <PieChart width={300} height={250}>
        <Pie
          data={pieData}
          cx={150}
          cy={120}
          innerRadius={50}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {pieData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>

  </div>
</div>

  )
};

export default Dashboard;