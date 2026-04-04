import React, { useState } from 'react';
import { analyzeResume } from '../services/api';

export default function Upload({ setResult }) {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Please upload your resume as PDF");
    if (!jobDesc) return alert("Paste JD to compare!");

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobDesc', jobDesc);

    setLoading(true);
   try {
  const data = await analyzeResume(formData);
  setResult(data);
} catch (e) {
  alert(e?.response?.data?.error || "Only standard PDFs are allowed. Try re-exporting your resume.");
}
    setLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 rounded-xl shadow bg-white mt-8">
      <h2 className="text-xl font-bold mb-3">1. Upload Resume</h2>
      <input
        type="file"
        accept="application/pdf"
        onChange={e => setFile(e.target.files[0])}
        className="mb-4"
      />

      <h2 className="text-xl font-bold mb-3">2. Paste Job Description (JD)</h2>
      <textarea
        rows={6}
        className="border p-2 w-full mb-2 rounded"
        value={jobDesc}
        onChange={e => setJobDesc(e.target.value)}
        placeholder="Paste the entire job description here"
      />
      <button
        className="mt-4 px-8 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
        onClick={handleUpload}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>
    </div>
  );
}