import React, { useEffect, useState } from "react";
import { getRecords, addRecord } from "../api/caseRecords";

export default function CaseRecords() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    case_id: "",
    title: "",
    status: "",
    date: "",
  });

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const data = await getRecords();
      setRecords(data);
    } catch (err) {
      console.error("Error fetching records:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.case_id || !form.title || !form.status || !form.date) {
      alert("Please fill all fields");
      return;
    }
    try {
      await addRecord(form);
      alert("Case record added successfully!");
      setForm({ case_id: "", title: "", status: "", date: "" });
      fetchRecords(); // Refresh list
    } catch (err) {
      console.error("Error adding record:", err);
      alert("Failed to add record");
    }
  };

  return (
    <div className="max-w-4xl mx-auto text-gray-200">
      <h2 className="text-2xl font-semibold mb-4">📂 Case Records</h2>

      {/* Add Record Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-6 bg-gray-900 p-4 rounded-xl border border-gray-800"
      >
        <h3 className="text-lg font-medium mb-3">Add New Case</h3>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Case ID"
            value={form.case_id}
            onChange={(e) => setForm({ ...form, case_id: e.target.value })}
            className="p-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="p-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="p-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="p-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          className="mt-4 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
        >
          Add Record
        </button>
      </form>

      {/* Records Table */}
      <div className="overflow-x-auto bg-gray-900 border border-gray-800 rounded-xl">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-800 text-gray-400 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Case ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec, idx) => (
              <tr key={idx} className="border-t border-gray-800">
                <td className="px-4 py-3">{rec.case_id}</td>
                <td className="px-4 py-3">{rec.title}</td>
                <td className="px-4 py-3">{rec.status}</td>
                <td className="px-4 py-3">{rec.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
