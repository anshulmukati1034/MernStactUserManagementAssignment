import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { LogOut, LayoutDashboard, User, Key } from "lucide-react";

export default function Header() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  const [name, setName] = useState(sessionStorage.getItem("name"));
  const [role, setRole] = useState(sessionStorage.getItem("role"));
  const [image, setImage] = useState(sessionStorage.getItem("image"));

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  const isUser = role === "user";

  // CLOSE OUTSIDE CLICK
  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // SYNC
  useEffect(() => {
    const syncUser = () => {
      setName(sessionStorage.getItem("name"));
      setRole(sessionStorage.getItem("role"));
      setImage(sessionStorage.getItem("image"));
    };

    window.addEventListener("userUpdated", syncUser);
    return () => window.removeEventListener("userUpdated", syncUser);
  }, []);

  // LOGOUT
  const logout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout from your account?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Stay Logged In",
    }).then((res) => {
      if (res.isConfirmed) {
        sessionStorage.clear();
        navigate("/login");
      }
    });
  };

  return (
    <header className="w-full bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* LEFT */}
        <div
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="bg-indigo-600 text-white p-2 rounded-lg">
            <LayoutDashboard size={18} />
          </div>
          <h2 className="text-lg font-semibold">MERN Dashboard</h2>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3 relative" ref={dropdownRef}>
          {/* ❌ NOT LOGGED IN */}
          {!token ? (
            <>
              <button
                onClick={() => navigate("/login")}
                className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Login
              </button>

              <button
                onClick={() => navigate("/signup")}
                className="px-4 py-2 text-sm border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50"
              >
                Signup
              </button>
            </>
          ) : (
            <>
              {/* USER INFO */}
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-sm font-medium">{name}</span>
                <span className="text-xs text-gray-500 capitalize">
                  {role === "user" ? "User" : role}
                </span>
              </div>

              {/* AVATAR */}
              <div
                onClick={() => {
                  if (!isUser) setOpen(!open);
                }}
                className="w-10 h-10 rounded-full overflow-hidden bg-indigo-100 flex items-center justify-center font-semibold cursor-pointer"
              >
                {image ? (
                  <img src={image} className="w-full h-full object-cover" />
                ) : (
                  name?.charAt(0).toUpperCase()
                )}
              </div>

              {/* 👤 USER → ONLY LOGOUT */}
              {isUser ? (
                <button
                  onClick={logout}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 text-sm"
                >
                  <LogOut size={16} /> Logout
                </button>
              ) : (
                /* 👨‍💼 ADMIN → DROPDOWN */
                open && (
                  <div className="absolute right-0 top-12 w-52 bg-white border rounded-xl shadow-lg p-2 animate-fadeIn">
                    <button
                      onClick={() => {
                        navigate("/dashboard");
                        setOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg text-sm"
                    >
                      <LayoutDashboard size={16} /> Dashboard
                    </button>

                    <button
                      onClick={() => {
                        navigate("/profile");
                        setOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg text-sm"
                    >
                      <User size={16} /> Profile
                    </button>

                    <button
                      onClick={() => {
                        navigate("/change-password");
                        setOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg text-sm"
                    >
                      <Key size={16} /> Change Password
                    </button>

                    <hr className="my-2" />

                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-3 py-2 hover:bg-red-100 text-red-500 rounded-lg text-sm"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )
              )}
            </>
          )}
        </div>
      </div>

      {/* ANIMATION */}
      <style>{`
        @keyframes fadeIn {
          from {opacity:0; transform: translateY(5px);}
          to {opacity:1; transform: translateY(0);}
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-in-out;
        }
      `}</style>
    </header>
  );
}
