import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContent } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { backendUrl, setIsLoggedin, setUserData } = useContext(AppContent);

  const links = [
    { path: "", label: "Indashboard" },
    { path: "adddash", label: "Add Internship" },
    { path: "managedash", label: "Manage Internship" },
  ];

  // 👇 Reusing your logout logic from Navbar
  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(backendUrl + "/api/auth/logout");
      if (data.success) {
        setIsLoggedin(false);
        setUserData(false);
        navigate("/");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white p-6 fixed top-0 bottom-0 left-0 shadow-lg flex flex-col justify-between">
        {/* Top section */}
        <div>
          <h2 className="text-2xl font-extrabold mb-8 tracking-wide">
            Dashboard
          </h2>
          <ul className="space-y-4">
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                    location.pathname.endsWith(link.path)
                      ? "bg-gray-700 text-white font-semibold"
                      : "text-gray-300 hover:bg-gray-700 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom section - Logout Button */}
        <button
          onClick={logout}
          className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition duration-200 font-semibold"
        >
          Logout
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 ml-64 p-6 bg-gray-100">
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;
