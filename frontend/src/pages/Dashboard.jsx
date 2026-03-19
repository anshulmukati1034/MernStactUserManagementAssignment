import { useEffect, useState } from "react";
import API from "../api/axios";
import Swal from "sweetalert2";

export default function Dashboard() {
  const role = sessionStorage.getItem("role");

  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  // 🔹 Fetch Users
  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");

      const filteredUsers = res.data.data.filter((u) => u.role === "user");

      setUsers(filteredUsers);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    if (role === "admin") fetchUsers();
  }, []);

  // 🔹 Add / Update User
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editUser) {
        let payload = { ...form };

        // remove empty password
        if (!form.password) {
          delete payload.password;
        }

        await API.put(`/users/${editUser._id}`, payload);

        // ✅ EDIT SUCCESS POPUP
        await Swal.fire({
          title: "Updated! ✏️",
          text: "User updated successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
      } else {
        await API.post("/users", form);

        // ✅ ADD SUCCESS POPUP
        await Swal.fire({
          title: "Created! 🎉",
          text: "User added successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
      }

      setShowModal(false);
      setEditUser(null);
      setForm({ name: "", email: "", password: "", role: "user" });
      fetchUsers();
    } catch (err) {
      Swal.fire({
        title: "Error ❌",
        text: err.response?.data?.msg || "Something went wrong",
        icon: "error",
      });
    }
  };

  //  Delete User
  const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: "Are you sure? ⚠️",
    text: "This user will be permanently deleted!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, Delete",
    cancelButtonText: "Cancel",
  });

  if (result.isConfirmed) {
    try {
      await API.delete(`/users/${id}`);

      // ✅ Success Popup
      await Swal.fire({
        title: "Deleted! 🗑️",
        text: "User has been deleted successfully",
        icon: "success",
        confirmButtonText: "OK",
      });

      fetchUsers();
    } catch (err) {
      Swal.fire({
        title: "Error ❌",
        text: err.response?.data?.msg || "Delete failed",
        icon: "error",
      });
    }
  }
};

  // Edit User
  const handleEdit = (user) => {
    Swal.fire({
      title: "Edit User?",
      text: `Do you want to edit ${user.name}?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Edit",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#3b82f6",
    }).then((result) => {
      if (result.isConfirmed) {
        setEditUser(user);

        setForm({
          name: user.name,
          email: user.email,
          password: "",
          role: user.role,
        });

        setShowModal(true);
      }
    });
  };

  // Normal User View
  if (role === "user") {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-semibold">
        Welcome User 🎉
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>

        <button
          onClick={() => {
            setShowModal(true);
            setEditUser(null);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Add User
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-t">
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">
                  <span className="px-2 py-1 bg-gray-200 rounded">
                    {u.role}
                  </span>
                </td>

                <td className="p-3 space-x-2">
                  <button
                    onClick={() => handleEdit(u)}
                    className="bg-yellow-400 px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(u._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🔥 Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">
              {editUser ? "Edit User" : "Add User"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full p-2 border rounded"
                required
              />

              <input
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full p-2 border rounded"
                required
              />

              <input
                type="password"
                placeholder={
                  editUser ? "Leave blank to keep same password" : "Password"
                }
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full p-2 border rounded"
                required={!editUser}
              />

              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full p-2 border rounded"
              >
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-3 py-1 bg-gray-300 rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-1 bg-blue-600 text-white rounded"
                >
                  {editUser ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
