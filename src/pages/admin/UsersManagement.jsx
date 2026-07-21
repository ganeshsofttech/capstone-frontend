import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Customer",
  });

  const fetchUsers = async () => {
    try {
      const { data } = await API.get("/api/users/getUser");
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setEditingId(null);

    setFormData({
      name: "",
      email: "",
      password: "",
      role: "Customer",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // await API.put(`/api/users/${editingId}`, formData);

        const response = API.put(`/api/auth/${editingId}`, formData)
          .then((response) => {
            console.log("User Updated:", response.data);
            alert("✅ User Updated Successfully.");
          })
          .catch((error) => {
            console.log(error);
            // alert(error);
            alert(error.response?.data?.message || "Something went wrong");
          });
      } else {
        // await API.post("/api/users", formData);
        const response = API.post("/api/auth/register", formData)
          .then((response) => {
            console.log("User Created:", response.data);
            alert("✅ User Created Successfully.");
          })
          .catch((error) => {
            console.log(error);
            // alert(error);
            alert(error.response?.data?.message || "Something went wrong");
          });
      }

      resetForm();
      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (user) => {
    setEditingId(user._id);

    setFormData({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await API.delete(`/api/auth/${id}`);

      setUsers((prev) => prev.filter((user) => user._id !== id));

      alert("User deleted successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="container py-4">
      {/* User Form */}
      <div className="card shadow border-0 mb-4">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">{editingId ? "Edit User" : "Add User"}</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Name</label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Password</label>

                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={formData.password}
                  onChange={handleChange}
                  required={!editingId}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Role</label>

                <select
                  name="role"
                  className="form-select"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="Customer">Customer</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
            </div>
            <div className="text-start mt-2">
              <button
                type="submit"
                className="btn btn-success me-2"
                style={{ width: "auto" }}
              >
                {editingId ? "Update User" : "Create User"}
              </button>
            </div>
            {editingId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Users Table */}
      <div className="card shadow border-0">
        <div className="card-header bg-dark text-white d-flex justify-content-between">
          <h3 className="mb-0">Users</h3>

          <span className="badge bg-light text-dark">{users.length} Users</span>
        </div>

        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>

                    <td>{user.email}</td>

                    <td>
                      <span
                        className={`badge ${
                          user.role === "Admin" ? "bg-danger" : "bg-primary"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>

                    <td className="d-flex flex-nowrap">
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(user)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(user._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {users.length === 0 && (
              <div className="alert alert-info">No users found.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
