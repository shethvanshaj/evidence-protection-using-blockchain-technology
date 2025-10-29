import React, { useState } from "react";
import apiClient from "../api/client";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await apiClient.post("/register", { username, password });
      setMsg("Registered successfully. Redirecting...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMsg("Username already exists");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-900">
      <form
        onSubmit={handleRegister}
        className="bg-gray-800 p-8 rounded-xl shadow-lg w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Register Investigator</h2>
        <input
          type="text"
          placeholder="Username"
          className="w-full mb-3 p-2 rounded bg-gray-700 border border-gray-600"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-2 rounded bg-gray-700 border border-gray-600"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 py-2 rounded font-semibold"
        >
          Register
        </button>
        {msg && <p className="text-yellow-400 mt-3 text-sm">{msg}</p>}
      </form>
    </div>
  );
}
