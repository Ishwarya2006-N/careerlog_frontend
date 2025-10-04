import { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContent } from "../context/AppContext";

function Dashboard({ userName }) {
  const {userData}=useContext(AppContent)
  return (
    <div className="min-h-screen bg-gray-100 p-6 md:ml-64">
      <div className="max-w-4xl mx-auto mt-12">
        <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-200">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            👋 Welcome, {userData? userData.name : "Developer"}!
          </h1>
          <p className="text-gray-600 mb-8 text-lg">
            This is your internship dashboard. Here you can easily add new internship applications, 
            track their status, and manage all your submissions in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <Link
              to="adddash"
              className="flex-1 px-6 py-4 text-center bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition shadow-md"
            >
              ➕ Add Internship
            </Link>
            <Link
              to="managedash"
              className="flex-1 px-6 py-4 text-center bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition shadow-md"
            >
              📋 Manage Internships
            </Link>
          </div>

          <p className="text-gray-400 text-sm mt-8 text-center">
            Keep track of your applications and never miss an opportunity!
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
