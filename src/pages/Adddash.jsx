import { useState } from "react";
import axios from "axios";

function AddInternshipForm({ fetchApplications }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [resumeFile, setResumeFile] = useState(null);
  const [appliedDate, setAppliedDate] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const formData = new FormData();
    formData.append("company", company);
    formData.append("role", role);
    formData.append("status", status);
    formData.append("appliedDate", appliedDate || new Date());
    if (resumeFile) formData.append("resume", resumeFile);

    try {
      await axios.post("http://localhost:4000/api/applications", formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      // reset form
      setCompany("");
      setRole("");
      setResumeFile(null);
      setAppliedDate("");
      setStatus("Applied");

      if (fetchApplications) fetchApplications();
    } catch (err) {
      console.error("Error creating application:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to create application");
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-10 bg-gray-100 rounded-3xl shadow-xl border border-gray-300 mt-10 ">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center text-gray-900">
        Add Internship
      </h2>

      {error && (
        <p className="text-red-600 mb-4 text-center font-medium animate-pulse">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company Name"
          required
          className="px-6 py-4 border rounded-2xl focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-sm placeholder-gray-400 transition text-lg placeholder-black"
        />
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role / Position"
          required
          className="px-6 py-4 border rounded-2xl focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-sm placeholder-gray-400 transition placeholder-black  text-lg"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-6 py-4 border rounded-2xl focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-sm transition text-lg"
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Selected</option>
          <option>Rejected</option>
        </select>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setResumeFile(e.target.files[0])}
          className="px-4 py-3 border rounded-2xl cursor-pointer text-gray-700 hover:bg-gray-50 transition"
        />
        <input
          type="date"
          value={appliedDate}
          onChange={(e) => setAppliedDate(e.target.value)}
          className="px-6 py-4 border rounded-2xl focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-sm transition text-lg"
        />
        <button
          type="submit"
          className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold rounded-2xl hover:from-blue-600 hover:to-blue-800 shadow-lg transition duration-300 ease-in-out text-lg"
        >
          Add Internship
        </button>
      </form>
    </div>
  );
}

export default AddInternshipForm;
