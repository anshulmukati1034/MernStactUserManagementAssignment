import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { LogOut, User, Shield } from "lucide-react";
import Swal from "sweetalert2";

const UserDashboard = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    setName(sessionStorage.getItem("name"));
    setRole(sessionStorage.getItem("role"));
  }, []);

const handleLogout = async () => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You will be logged out of your account",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, Logout",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6b7280",
  });

  if (result.isConfirmed) {
    await Swal.fire({
      title: "Logged Out",
      text: "You have been successfully logged out",
      icon: "success",
      timer: 1500,
      showConfirmButton: false,
    });

    sessionStorage.clear();
    navigate("/login");
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-100 to-purple-100 flex items-center justify-center px-4">

      {/* CARD */}
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl p-8 border border-white/30 text-center">

        {/* Avatar */}
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
          {name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome {name || "User"} 👋
        </h2>

        <p className="text-gray-500 text-sm mb-6">
          Glad to see you back!
        </p>

        {/* Info Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">

          <div className="bg-white p-4 rounded-xl shadow hover:shadow-md transition flex flex-col items-center">
            <User className="text-blue-500 mb-1" />
            <p className="text-xs text-gray-400">Name</p>
            <p className="font-semibold">{name || "User"}</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow hover:shadow-md transition flex flex-col items-center">
            <Shield className="text-purple-500 mb-1" />
            <p className="text-xs text-gray-400">Role</p>
            <p className="font-semibold text-purple-600">{role}</p>
          </div>

        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] hover:shadow-xl transition-all duration-200"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>
    </div>
  );
};

export default UserDashboard;