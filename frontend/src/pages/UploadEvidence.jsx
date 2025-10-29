import React, { useState, useRef } from "react";
import apiClient from "../api/client";

export default function UploadEvidence() {
  const [file, setFile] = useState(null);
  const [cid, setCid] = useState("");
  const [status, setStatus] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [progress, setProgress] = useState(0);
  const dropRef = useRef(null);

  // Drag-and-drop events
  const handleDragOver = (e) => {
    e.preventDefault();
    dropRef.current.classList.add("border-blue-400");
  };

  const handleDragLeave = () => {
    dropRef.current.classList.remove("border-blue-400");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    dropRef.current.classList.remove("border-blue-400");
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) setFile(droppedFile);
  };

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return alert("Select or drop a file first");

    setStatus("Uploading...");
    setProgress(0);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await apiClient.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(percent);
        },
      });

      const data = res.data;
      const newCid = data.cid;
      setCid(newCid);
      setStatus("Upload Successful ✅");
      setUploadedFiles((prev) => [
        ...prev,
        { name: file.name, cid: newCid, date: new Date().toLocaleString() },
      ]);
      setFile(null);
      setProgress(0);
    } catch (err) {
      console.error(err);
      setStatus("Upload Failed ❌");
      setProgress(0);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Upload Section */}
      <section className="flex-1 bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
        <h2 className="text-xl font-semibold mb-4">Upload Evidence</h2>

        {/* Drop Zone */}
        <div
          ref={dropRef}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className="border-2 border-dashed border-gray-700 rounded-xl p-10 text-center cursor-pointer hover:border-gray-600 transition"
          onClick={() => document.getElementById("fileInput").click()}
        >
          {file ? (
            <p className="text-blue-400 font-medium">{file.name}</p>
          ) : (
            <p className="text-gray-400">
              Drag & drop file here or{" "}
              <span className="text-blue-400 underline">browse</span>
            </p>
          )}
          <input
            id="fileInput"
            type="file"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* Progress Bar */}
        {progress > 0 && (
          <div className="w-full bg-gray-800 rounded-full h-2 mt-4">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-200"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          className="mt-4 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium transition"
        >
          Upload to IPFS
        </button>

        {/* Status */}
        {status && <p className="mt-3 text-sm text-yellow-400">{status}</p>}

        {/* CID Display with Copy */}
        {cid && (
          <div className="mt-3 text-green-400 break-all">
            CID: {cid}{" "}
            <button
              className="ml-2 text-yellow-400 underline"
              onClick={() => navigator.clipboard.writeText(cid)}
            >
              Copy
            </button>
            <br />
            <a
              href={`https://ipfs.io/ipfs/${cid}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-400"
            >
              View on IPFS
            </a>
          </div>
        )}
      </section>

      {/* Uploaded Files Section */}
      <section className="flex-1 bg-gray-900/50 border border-gray-800 rounded-2xl p-6 overflow-auto">
        <h2 className="text-xl font-semibold mb-4">Uploaded Files</h2>

        {uploadedFiles.length === 0 ? (
          <p className="text-gray-500">No files uploaded yet.</p>
        ) : (
          <ul className="space-y-3">
            {uploadedFiles.map((f, i) => (
              <li
                key={i}
                className="bg-gray-800 p-3 rounded-lg flex justify-between items-center"
              >
                <div>
                  <span className="font-medium">{f.name}</span>
                  <p className="text-xs text-gray-400">{f.date}</p>
                </div>
                <a
                  href={`https://ipfs.io/ipfs/${f.cid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline text-sm"
                >
                  View
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
