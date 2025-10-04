import { useEffect, useState } from "react";
import axios from "axios";

function ManageInternships() {
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");

  const fetchApplications = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/applications", {
        withCredentials: true,
      });
      setApplications(res.data.data || []);
    } catch (err) {
      console.error("Error fetching applications:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to fetch applications");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(
        `http://localhost:4000/api/applications/${id}`,
        { status: newStatus },
        { withCredentials: true }
      );
      fetchApplications();
    } catch (err) {
      console.error("Error updating status:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to update status");
    }
  };

  const deleteApplication = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/applications/${id}`, {
        withCredentials: true,
      });
      fetchApplications();
    } catch (err) {
      console.error("Error deleting application:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to delete application");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:ml-64">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">📋 Manage Internships</h2>
      {error && <p className="text-red-600 mb-3">{error}</p>}

      {applications.length === 0 ? (
        <p className="text-gray-600 text-center mt-10 text-lg">
          No internships added yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((app) => (
            <div
              key={app._id}
              className="p-6 bg-white rounded-xl shadow hover:shadow-md border border-gray-200 transition flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{app.company}</h3>
                <p className="text-gray-600">{app.role}</p>
                <p className="mt-2 text-sm text-gray-500">
                  Applied on: {new Date(app.appliedDate).toLocaleDateString()}
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <label className="text-sm text-gray-600">Status:</label>
                  <select
                    value={app.status}
                    onChange={(e) => updateStatus(app._id, e.target.value)}
                    className="px-2 py-1 border rounded-md text-sm"
                  >
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Selected</option>
                    <option>Rejected</option>
                  </select>

                  <button
                    onClick={() => deleteApplication(app._id)}
                    className="ml-auto px-3 py-1 text-sm font-medium text-white bg-gray-500 hover:bg-gray-600 transition rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {app.resumeLink && (
                <a
                  href={`http://localhost:4000/${app.resumeLink}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
                >
                  View Resume
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ManageInternships;
