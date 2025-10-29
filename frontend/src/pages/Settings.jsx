import React, { useState } from "react";

export default function Settings() {
  const [form, setForm] = useState({
    username: "Vanshaj",
    email: "analyst@example.com",
    notifications: true,
  });

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSave = () => {
    alert("Settings saved successfully ✅");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6 text-blue-400">User Settings</h2>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-xl">
        <label className="block mb-4">
          <span className="text-gray-400 text-sm">Username</span>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full mt-1 p-2 rounded-md bg-gray-800 border border-gray-700 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-400 text-sm">Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full mt-1 p-2 rounded-md bg-gray-800 border border-gray-700 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </label>

        <label className="flex items-center gap-2 mb-6">
          <input
            type="checkbox"
            name="notifications"
            checked={form.notifications}
            onChange={handleChange}
            className="accent-blue-500"
          />
          <span className="text-gray-300">Enable notifications</span>
        </label>

        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-lg"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
