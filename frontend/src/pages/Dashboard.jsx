import React from "react";

export default function Dashboard() {
  const stats = [
    { label: "Total Cases", value: 42 },
    { label: "Pending Reviews", value: 8 },
    { label: "Verified Evidences", value: 76 },
    { label: "Users Online", value: 3 },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6 text-blue-400">Dashboard Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <div
            key={i}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-md hover:shadow-blue-900/20 transition-all"
          >
            <p className="text-gray-400 text-sm">{item.label}</p>
            <h3 className="text-3xl font-bold mt-2 text-blue-300">{item.value}</h3>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h3 className="text-xl font-semibold mb-4 text-blue-300">Recent Activity</h3>
        <ul className="space-y-3 text-gray-400">
          <li>🧾 Case #124 uploaded new evidence.</li>
          <li>🔍 Case #121 verified successfully.</li>
          <li>👮 User “Analyst01” logged in.</li>
          <li>⚖️ Case #110 moved to final review.</li>
        </ul>
      </div>
    </div>
  );
}
