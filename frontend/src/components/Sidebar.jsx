import { NavLink } from "react-router-dom";
import { Users, User, Key } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-gray-900 text-white p-6 hidden md:flex flex-col shadow-lg z-40">

      {/* TITLE */}
      <h2 className="text-2xl font-bold mb-10 tracking-wide">
        Admin Panel
      </h2>

      {/* MENU */}
      <nav className="flex flex-col gap-2">

        {/* USERS */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
              isActive
                ? "bg-gray-800 text-white"
                : "hover:bg-gray-800 text-gray-300"
            }`
          }
        >
          <Users size={18} />
          Users
        </NavLink>

        {/* PROFILE */}
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
              isActive
                ? "bg-gray-800 text-white"
                : "hover:bg-gray-800 text-gray-300"
            }`
          }
        >
          <User size={18} />
          Profile
        </NavLink>

        {/* CHANGE PASSWORD */}
        <NavLink
          to="/change-password"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
              isActive
                ? "bg-gray-800 text-white"
                : "hover:bg-gray-800 text-gray-300"
            }`
          }
        >
          <Key size={18} />
          Change Password
        </NavLink>

      </nav>
    </aside>
  );
};

export { Sidebar };