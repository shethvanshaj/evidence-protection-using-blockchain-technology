import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import UploadEvidence from "./pages/UploadEvidence";
import CaseRecords from "./pages/CaseRecords";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
        {/* Navbar */}
        <header className="border-b border-gray-800 p-4 flex justify-between items-center bg-gray-900/60 backdrop-blur-md">
          <h1 className="text-xl font-semibold tracking-wide">
            🧾 Evidence Protection System
          </h1>

          <nav className="flex gap-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-blue-400 transition ${isActive ? "text-blue-400" : "text-gray-300"}`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/upload"
              className={({ isActive }) =>
                `hover:text-blue-400 transition ${isActive ? "text-blue-400" : "text-gray-300"}`
              }
            >
              Upload Evidence
            </NavLink>

            <NavLink
              to="/records"
              className={({ isActive }) =>
                `hover:text-blue-400 transition ${isActive ? "text-blue-400" : "text-gray-300"}`
              }
            >
              Case Records
            </NavLink>

            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `hover:text-blue-400 transition ${isActive ? "text-blue-400" : "text-gray-300"}`
              }
            >
              Settings
            </NavLink>
          </nav>

          <span className="text-sm text-green-400">● IPFS Connected</span>
        </header>

        {/* Page Container */}
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<UploadEvidence />} />
            <Route path="/records" element={<CaseRecords />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-800 p-4 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Evidence Protection System — Secured by IPFS
        </footer>
      </div>
    </Router>
  );
}
