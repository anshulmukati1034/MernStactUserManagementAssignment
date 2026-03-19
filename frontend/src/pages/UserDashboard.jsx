import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const navigate = useNavigate();

  const name = sessionStorage.getItem("name");
  const role = sessionStorage.getItem("role");

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-400 to-blue-500">

      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md text-center">

        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome {name || "User"} 👋
        </h2>

        <p className="text-gray-600 text-lg mb-6">
          Role: <span className="font-semibold text-blue-600">{role}</span>
        </p>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition duration-300"
        >
          Logout
        </button>

      </div>
    </div>
  );
};

export default UserDashboard;