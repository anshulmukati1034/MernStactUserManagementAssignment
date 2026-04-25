import { useEffect, useState } from "react";
import API from "../../api/axios";
import Swal from "sweetalert2";
import { Pencil, Trash2, Plus, Search, Users, X, Shield } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDebounce } from "../../hook/useDebounce";
import { Pagination } from "../../components/Pagination";
import { Sidebar } from "../../components/Sidebar";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const debouncedSearch = useDebounce(search, 400);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const closeModal = () => {
    setShowModal(false);
    setEditUser(null);
    setForm({ name: "", email: "", password: "", role: "user" });
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await API.get(
        `/users?page=${currentPage}&limit=${limit}&search=${debouncedSearch}`,
      );
      setUsers(res.data.data);
      setTotalPages(res.data.totalPages);
      setTotal(res.data.total);
    } catch {
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = async (user) => {
    try {
      const result = await Swal.fire({
        title: "Change status?",
        text: `Make user ${user.status === 1 ? "Inactive" : "Active"}?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#6366f1",
        cancelButtonColor: "#94a3b8",
        confirmButtonText: "Yes, update",
      });

      if (!result.isConfirmed) return;

      const newStatus = user.status === 1 ? 0 : 1;

      await API.post("/users/update-status", {
        userId: user._id,
        status: newStatus,
      });

      toast.success(`User ${newStatus === 1 ? "Activated" : "Deactivated"}`);

      fetchUsers(); // refresh
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);
  useEffect(() => {
    fetchUsers();
  }, [currentPage, debouncedSearch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editUser) {
        let payload = { ...form };
        if (!form.password?.trim()) delete payload.password;
        const isSame =
          editUser.name === form.name &&
          editUser.email === form.email &&
          editUser.role === form.role &&
          !form.password;
        if (isSame) {
          toast.info("No changes made");
          return;
        }
        await API.put(`/users/${editUser._id}`, payload);
        toast.success("User updated");
      } else {
        await API.post("/users", form);
        toast.success("User added");
      }
      closeModal();
      fetchUsers();
    } catch {
      toast.error("Error saving user");
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete user?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#94a3b8",
      confirmButtonText: "Yes, delete",
    });
    if (result.isConfirmed) {
      await API.delete(`/users/${id}`);
      toast.success("Deleted successfully");
      fetchUsers();
    }
  };

  const handleEdit = (user) => {
    setEditUser(user);
    setForm({ ...user, password: "" });
    setShowModal(true);
  };

  return (
    <div
      className="flex min-h-screen bg-[#f0f4ff]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <Sidebar />

      <main className="flex-1 p-4 sm:p-6 ml-0 md:ml-64 min-w-0">
        {/* ── HEADER ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 leading-tight">
              Users
            </h1>
            <p className="text-sm text-slate-400 font-medium mt-0.5">
              Manage your team members
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 active:scale-[0.98]
              text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-150
              self-start sm:self-auto shadow-[0_4px_14px_rgba(99,102,241,0.25)]"
          >
            <Plus size={15} /> Add User
          </button>
        </div>

        {/* ── STATS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
          {[
            {
              label: "Total Users",
              value: total,
              color: "text-indigo-500",
              bg: "bg-indigo-50",
              icon: <Users size={16} />,
            },
            {
              label: "Active Users",
              value: users.filter((u) => u.status === 1).length,
              color: "text-emerald-500",
              bg: "bg-emerald-50",
              icon: "🟢",
            },
            {
              label: "Inactive Users",
              value: users.filter((u) => u.status === 0).length,
              color: "text-rose-500",
              bg: "bg-rose-50",
              icon: "🔴",
            },
          ].map(({ label, value, color, bg, icon }) => (
            <div
              key={label}
              className="bg-white border border-[#e8edff] rounded-2xl px-5 py-4 flex items-center gap-4
      transition-all duration-200
      hover:-translate-y-1 hover:shadow-[0_6px_20px_rgba(99,102,241,0.10)]
      active:scale-[0.97] active:shadow-inner"
            >
              <div
                className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center ${color} flex-shrink-0`}
              >
                {icon}
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                  {label}
                </p>
                <p className="text-2xl font-extrabold text-slate-800 leading-tight">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── SEARCH ── */}
        <div className="mb-4">
          <div className="relative max-w-xs">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={15}
            />
            <input
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#e8edff] bg-white
                text-sm text-slate-700 placeholder:text-slate-400
                focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
                transition-all duration-150"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* ── TABLE ── */}
        <div
          className="bg-white rounded-2xl border border-[#e8edff] overflow-hidden
          shadow-[0_1px_4px_rgba(99,102,241,0.06)] mb-4"
        >
          {loading ? (
            <div className="p-12 text-center text-slate-400 text-sm font-medium">
              <div className="w-6 h-6 border-2 border-indigo-300 border-t-indigo-500 rounded-full animate-spin mx-auto mb-3" />
              Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <Users size={36} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm font-medium">No users found</p>
            </div>
          ) : (
            /* Responsive scroll wrapper */
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px]">
                <thead>
                  <tr className="bg-[#f8faff] border-b border-[#e8edff]">
                    {["User", "Email", "Role", "Actions"].map((h, i) => (
                      <th
                        key={h}
                        className={`px-5 py-3.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest
                          ${i === 3 ? "text-center" : "text-left"}`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {users.map((u) => (
                    <tr
                      key={u._id}
                      className="border-b border-[#f1f5f9] hover:bg-[#f8faff] transition-colors duration-100"
                    >
                      {/* Name */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500
                            text-white text-sm font-bold flex items-center justify-center flex-shrink-0
                            shadow-[0_2px_8px_rgba(99,102,241,0.22)]"
                          >
                            {u.name?.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">
                            {u.name}
                          </span>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-5 py-3.5 text-sm text-slate-400 font-medium whitespace-nowrap">
                        {u.email}
                      </td>

                      {/* Role badge */}
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide
                          ${
                            u.role === "admin"
                              ? "bg-violet-50 text-violet-600 border border-violet-100"
                              : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-3.5">
                        <button
                          onClick={() => handleStatusToggle(u)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-wide transition-all duration-150
      ${
        u.status === 1
          ? "bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-100"
          : "bg-rose-50 text-rose-500 border border-rose-100 hover:bg-rose-100"
      }`}
                        >
                          {u.status === 1 ? "Active" : "Inactive"}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEdit(u)}
                            className="w-8 h-8 rounded-lg bg-indigo-50 hover:bg-indigo-100 flex items-center justify-center
                              transition-colors duration-150 group"
                            title="Edit"
                          >
                            <Pencil
                              size={13}
                              className="text-indigo-500 group-hover:text-indigo-700"
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── PAGINATION ── */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          total={total}
          limit={limit}
          setCurrentPage={setCurrentPage}
        />

        <ToastContainer
          position="bottom-right"
          toastClassName="!rounded-xl !text-sm !font-medium"
        />
      </main>

      {/* ── MODAL ── */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center px-4">
          <div
            className="bg-white w-full max-w-md rounded-2xl border border-[#e8edff]
            shadow-[0_20px_60px_rgba(99,102,241,0.18)] animate-[scaleIn_0.2s_ease-out]"
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#f1f5f9]">
              <div>
                <h3 className="text-base font-extrabold text-slate-800">
                  {editUser ? "Edit User" : "Add New User"}
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">
                  {editUser
                    ? "Update user details below"
                    : "Fill in the details to create a user"}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center
                  transition-colors duration-150"
              >
                <X size={14} className="text-slate-500" />
              </button>
            </div>

            {/* Modal body */}
            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-3.5">
              {[
                { placeholder: "Full name", field: "name", type: "text" },
                { placeholder: "Email address", field: "email", type: "email" },
                {
                  placeholder: editUser
                    ? "New password (optional)"
                    : "Password",
                  field: "password",
                  type: "password",
                },
              ].map(({ placeholder, field, type }) => (
                <input
                  key={field}
                  type={type}
                  required={field !== "password" || !editUser}
                  placeholder={placeholder}
                  value={form[field]}
                  onChange={(e) =>
                    setForm({ ...form, [field]: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#e8edff] bg-[#f8faff]
                    text-sm text-slate-700 placeholder:text-slate-400
                    focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white focus:border-transparent
                    transition-all duration-150"
                />
              ))}

              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#e8edff] bg-[#f8faff]
                  text-sm text-slate-700
                  focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white focus:border-transparent
                  transition-all duration-150 appearance-none cursor-pointer"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 py-2.5 rounded-xl border border-[#e8edff] text-slate-500
                    text-sm font-semibold hover:bg-slate-50 transition-colors duration-150"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600
                    text-white text-sm font-bold transition-all duration-150
                    shadow-[0_4px_14px_rgba(99,102,241,0.25)] active:scale-[0.98]"
                >
                  {editUser ? "Save Changes" : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
