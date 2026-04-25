import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { LogOut, User, Shield, CheckSquare, Zap, Activity } from "lucide-react";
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
      confirmButtonColor: "#e11d48",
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

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric", year: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#f0f4ff] flex items-center justify-center px-4 py-8 font-[Plus_Jakarta_Sans,sans-serif]">
      <div className="w-full max-w-[440px]">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-4 px-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
            {today}
          </span>
          <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_0_4px_rgba(74,222,128,0.2)] animate-pulse" />
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05),0_20px_60px_-10px_rgba(99,102,241,0.12)] border border-[#e8edff] px-7 pt-8 pb-7
          animate-[slideUp_0.5s_cubic-bezier(0.22,1,0.36,1)_both]">

          {/* Header */}
          <div className="flex items-center gap-4 pb-6 mb-6 border-b border-slate-100">
            <div className="w-16 h-16 shrink-0 rounded-[18px] bg-gradient-to-br from-indigo-500 to-violet-500
              flex items-center justify-center text-white text-2xl font-extrabold
              shadow-[0_8px_24px_rgba(99,102,241,0.28)]">
              {name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div>
              <h2 className="text-[20px] font-extrabold text-slate-800 leading-tight">
                Welcome back, {name || "User"} 👋
              </h2>
              <p className="text-[13px] text-slate-400 font-medium mt-0.5">
                Glad to see you again!
              </p>
            </div>
          </div>

          {/* Info Tiles */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="bg-[#f8faff] border border-[#e8edff] rounded-2xl p-4 flex flex-col gap-1
              hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(99,102,241,0.10)] transition-all duration-200 cursor-default">
              <div className="w-8 h-8 rounded-[10px] bg-blue-50 flex items-center justify-center mb-1.5">
                <User size={15} className="text-blue-500" />
              </div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Name</span>
              <span className="text-[14px] font-bold text-slate-800 truncate">{name || "User"}</span>
            </div>

            <div className="bg-[#f8faff] border border-[#e8edff] rounded-2xl p-4 flex flex-col gap-1
              hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(99,102,241,0.10)] transition-all duration-200 cursor-default">
              <div className="w-8 h-8 rounded-[10px] bg-violet-50 flex items-center justify-center mb-1.5">
                <Shield size={15} className="text-violet-500" />
              </div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Role</span>
              <span className="text-[14px] font-bold text-violet-600 truncate">{role || "—"}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2.5 mb-5">
            {[
              { icon: <CheckSquare size={14} />, num: "12", label: "Tasks" },
              { icon: <Zap size={14} />, num: "4", label: "Active" },
              { icon: <Activity size={14} />, num: "99%", label: "Uptime" },
            ].map(({ icon, num, label }) => (
              <div key={label}
                className="bg-gradient-to-br from-[#f0f4ff] to-[#faf5ff] border border-[#e8edff] rounded-2xl py-3 px-2 text-center">
                <div className="text-[18px] font-extrabold text-indigo-500">{num}</div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl
              bg-gradient-to-r from-red-50 to-pink-50 border border-rose-200
              text-rose-600 text-sm font-bold
              hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(225,29,72,0.15)]
              active:scale-[0.98] transition-all duration-200"
          >
            <LogOut size={16} />
            Logout
          </button>

        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      `}</style>
    </div>
  );
};

export default UserDashboard;