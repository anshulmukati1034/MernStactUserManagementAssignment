import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Header() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");
  const name = sessionStorage.getItem("name");
  const role = sessionStorage.getItem("role");

  const logout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        sessionStorage.clear();
        navigate("/login");

        Swal.fire({
          title: "Logged Out!",
          text: "You have been successfully logged out.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  return (
    <div className="flex justify-between items-center px-6 py-3 bg-gray-900 text-white shadow-md">
      <h2 className="text-xl font-bold tracking-wide">MERN Auth</h2>

      {token ? (
        <div className="flex items-center gap-4">
          <span className="text-gray-300">
            {name} ({role})
          </span>

          <button
            onClick={logout}
            className="bg-red-500 px-4 py-1.5 rounded-lg font-medium hover:bg-red-600 transition duration-300"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-1.5 border border-blue-400 rounded-lg text-blue-400 hover:bg-blue-500 hover:text-white transition duration-300"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-4 py-1.5 bg-blue-500 rounded-lg text-white hover:bg-blue-600 transition duration-300"
          >
            Signup
          </Link>
        </div>
      )}
    </div>
  );
}
