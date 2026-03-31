import { useEffect, useState } from "react";
import API from "../../api/axios";
import Swal from "sweetalert2";
import {
  Pencil,
  Trash2,
  Plus,
  Search,
  Users,
  X,
} from "lucide-react";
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
        `/users?page=${currentPage}&limit=${limit}&search=${debouncedSearch}`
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
      toast.error("Error");
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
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
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-6 ml-0 md:ml-64">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Users</h1>
            <p className="text-sm text-gray-400">Manage your users</p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700 transition"
          >
            <Plus size={16} /> Add User
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow flex items-center gap-3 hover:shadow-md transition">
            <Users className="text-blue-500" />
            <div>
              <p className="text-sm text-gray-400">Total Users</p>
              <h2 className="text-xl font-bold">{total}</h2>
            </div>
          </div>
        </div>

        {/* SEARCH */}
        <div className="mb-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-3 text-gray-400" size={16} />
            <input
              className="w-full pl-10 pr-3 py-2 rounded-xl border bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 transition"
              placeholder="Search users..."
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          {loading ? (
            <div className="p-10 text-center">Loading...</div>
          ) : users.length === 0 ? (
            <div className="p-10 text-center text-gray-400">
              <Users size={40} className="mx-auto mb-2 opacity-50" />
              <p>No users found</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="p-4 text-left">User</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Role</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((u, index) => (
                  <tr
                    key={u._id}
                    className={`border-t hover:bg-blue-50 transition ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white flex items-center justify-center font-semibold shadow">
                        {u.name?.charAt(0).toUpperCase()}
                      </div>
                      {u.name}
                    </td>

                    <td className="p-4 text-gray-500">{u.email}</td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 text-xs rounded-full font-medium ${
                          u.role === "admin"
                            ? "bg-purple-100 text-purple-600"
                            : "bg-green-100 text-green-600"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>

                    <td className="p-4 flex justify-center gap-3">
                      <button
                        className="p-2 rounded-lg hover:bg-blue-100 transition"
                        onClick={() => handleEdit(u)}
                      >
                        <Pencil size={16} className="text-blue-600" />
                      </button>

                      <button
                        className="p-2 rounded-lg hover:bg-red-100 transition"
                        onClick={() => handleDelete(u._id)}
                      >
                        <Trash2 size={16} className="text-red-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* PAGINATION */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          total={total}
          limit={limit}
          setCurrentPage={setCurrentPage}
        />

        {/* MODAL */}
        {showModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-lg animate-scaleIn">
              <div className="flex justify-between mb-4">
                <h3 className="font-semibold text-lg">
                  {editUser ? "Edit User" : "New User"}
                </h3>
                <button onClick={closeModal}>
                  <X />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  className="w-full border p-2 rounded-lg"
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />

                <input
                  className="w-full border p-2 rounded-lg"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />

                <input
                  type="password"
                  className="w-full border p-2 rounded-lg"
                  placeholder={
                    editUser ? "New Password (optional)" : "Password"
                  }
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />

                <select
                  className="w-full border p-2 rounded-lg"
                  value={form.role}
                  onChange={(e) =>
                    setForm({ ...form, role: e.target.value })
                  }
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>

                <button className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition">
                  Save
                </button>
              </form>
            </div>
          </div>
        )}

        <ToastContainer />
      </main>

      {/* ANIMATION STYLE */}
      <style>
        {`
        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scaleIn {
          animation: scaleIn 0.2s ease-in-out;
        }
      `}
      </style>
    </div>
  );
}